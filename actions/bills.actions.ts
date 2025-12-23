'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// Validation schemas
const billItemSchema = z.object({
  description: z.string().min(1, 'Item description is required'),
  amount: z.number().positive('Amount must be positive'),
  assigned_to: z.array(z.string()).optional(), // Array of participant IDs
});

const participantSchema = z.object({
  name: z.string().min(1, 'Participant name is required'),
  email: z.string().email('Invalid email').optional(),
});

const createBillSchema = z.object({
  name: z.string().min(1, 'Bill name is required'),
  total_amount: z.number().positive('Total amount must be positive'),
  tip: z.number().min(0).optional(),
  tax: z.number().min(0).optional(),
  participants: z.array(participantSchema).min(2, 'At least 2 participants required'),
  items: z.array(billItemSchema).min(1, 'At least 1 line item required'),
  split_method: z.enum(['equal', 'custom', 'by_item']).default('equal'),
});

/**
 * Create a new bill
 */
export async function createBill(data: z.infer<typeof createBillSchema>) {
  try {
    // Validate input
    const validated = createBillSchema.parse(data);

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: 'Not authenticated' };
    }

    // Generate unique share token
    const shareToken = `bill_${crypto.randomUUID().replace(/-/g, '')}`;

    // Insert bill
    const { data: bill, error: billError } = await supabase
      .from('bills')
      .insert({
        user_id: user.id,
        name: validated.name,
        total_amount: validated.total_amount,
        tip: validated.tip || 0,
        tax: validated.tax || 0,
        split_method: validated.split_method,
        share_token: shareToken,
      })
      .select()
      .single();

    if (billError) {
      console.error('Error creating bill:', billError);
      return { error: 'Failed to create bill' };
    }

    // Insert participants
    const participantsData = validated.participants.map((p, index) => ({
      bill_id: bill.id,
      name: p.name,
      email: p.email || null,
      order_index: index,
    }));

    const { data: participants, error: participantsError } = await supabase
      .from('bill_participants')
      .insert(participantsData)
      .select();

    if (participantsError) {
      console.error('Error creating participants:', participantsError);
      return { error: 'Failed to add participants' };
    }

    // Insert line items
    const itemsData = validated.items.map((item, index) => ({
      bill_id: bill.id,
      description: item.description,
      amount: item.amount,
      order_index: index,
    }));

    const { error: itemsError } = await supabase
      .from('bill_items')
      .insert(itemsData);

    if (itemsError) {
      console.error('Error creating items:', itemsError);
      return { error: 'Failed to add line items' };
    }

    revalidatePath('/bill-split');

    return {
      success: true,
      bill,
      shareLink: `${process.env.NEXT_PUBLIC_APP_URL}/bill/${shareToken}`,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0].message };
    }
    console.error('Error creating bill:', error);
    return { error: 'An unexpected error occurred' };
  }
}

/**
 * Get all bills for current user
 */
export async function getUserBills() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: 'Not authenticated' };
    }

    const { data: bills, error } = await supabase
      .from('bills')
      .select(`
        *,
        bill_participants (*),
        bill_items (*)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching bills:', error);
      return { error: 'Failed to fetch bills' };
    }

    return { bills };
  } catch (error) {
    console.error('Error fetching bills:', error);
    return { error: 'An unexpected error occurred' };
  }
}

/**
 * Get bill by share token (public access)
 */
export async function getBillByShareToken(shareToken: string) {
  try {
    const supabase = await createClient();

    const { data: bill, error } = await supabase
      .from('bills')
      .select(`
        *,
        bill_participants (*),
        bill_items (*)
      `)
      .eq('share_token', shareToken)
      .single();

    if (error) {
      console.error('Error fetching bill:', error);
      return { error: 'Bill not found' };
    }

    return { bill };
  } catch (error) {
    console.error('Error fetching bill:', error);
    return { error: 'An unexpected error occurred' };
  }
}

/**
 * Update bill
 */
export async function updateBill(
  billId: string,
  data: Partial<z.infer<typeof createBillSchema>>
) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: 'Not authenticated' };
    }

    // Update basic bill info
    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.total_amount) updateData.total_amount = data.total_amount;
    if (data.tip !== undefined) updateData.tip = data.tip;
    if (data.tax !== undefined) updateData.tax = data.tax;
    if (data.split_method) updateData.split_method = data.split_method;

    const { error: billError } = await supabase
      .from('bills')
      .update(updateData)
      .eq('id', billId)
      .eq('user_id', user.id);

    if (billError) {
      console.error('Error updating bill:', billError);
      return { error: 'Failed to update bill' };
    }

    revalidatePath('/bill-split');
    revalidatePath(`/bill/${billId}`);

    return { success: true };
  } catch (error) {
    console.error('Error updating bill:', error);
    return { error: 'An unexpected error occurred' };
  }
}

/**
 * Delete bill
 */
export async function deleteBill(billId: string) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: 'Not authenticated' };
    }

    // Delete bill (cascade will delete participants and items)
    const { error } = await supabase
      .from('bills')
      .delete()
      .eq('id', billId)
      .eq('user_id', user.id);

    if (error) {
      console.error('Error deleting bill:', error);
      return { error: 'Failed to delete bill' };
    }

    revalidatePath('/bill-split');

    return { success: true };
  } catch (error) {
    console.error('Error deleting bill:', error);
    return { error: 'An unexpected error occurred' };
  }
}

/**
 * Generate new share link for a bill
 */
export async function generateShareLink(billId: string) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { error: 'Not authenticated' };
    }

    // Generate new share token
    const shareToken = `bill_${crypto.randomUUID().replace(/-/g, '')}`;

    const { error } = await supabase
      .from('bills')
      .update({ share_token: shareToken })
      .eq('id', billId)
      .eq('user_id', user.id);

    if (error) {
      console.error('Error generating share link:', error);
      return { error: 'Failed to generate share link' };
    }

    return {
      success: true,
      shareLink: `${process.env.NEXT_PUBLIC_APP_URL}/bill/${shareToken}`,
    };
  } catch (error) {
    console.error('Error generating share link:', error);
    return { error: 'An unexpected error occurred' };
  }
}
