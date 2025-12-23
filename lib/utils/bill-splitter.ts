/**
 * Bill Splitter Utility
 * Handles bill split calculations for equal, custom, and by-item splits
 */

export interface BillItem {
  id: string;
  description: string;
  amount: number;
  assigned_to?: string[]; // Participant IDs
}

export interface Participant {
  id: string;
  name: string;
  email?: string;
}

export interface Bill {
  items: BillItem[];
  participants: Participant[];
  tip: number;
  tax: number;
  split_method: 'equal' | 'custom' | 'by_item';
}

export interface SplitResult {
  participantId: string;
  participantName: string;
  subtotal: number;
  tipShare: number;
  taxShare: number;
  total: number;
  items: BillItem[];
}

/**
 * Calculate equal split (default method)
 */
export function calculateEqualSplit(bill: Bill): SplitResult[] {
  const participantCount = bill.participants.length;
  if (participantCount === 0) return [];

  // Calculate subtotal
  const subtotal = bill.items.reduce((sum, item) => sum + item.amount, 0);
  const total = subtotal + bill.tip + bill.tax;

  // Split equally
  const perPersonSubtotal = subtotal / participantCount;
  const perPersonTip = bill.tip / participantCount;
  const perPersonTax = bill.tax / participantCount;
  const perPersonTotal = total / participantCount;

  return bill.participants.map((participant) => ({
    participantId: participant.id,
    participantName: participant.name,
    subtotal: perPersonSubtotal,
    tipShare: perPersonTip,
    taxShare: perPersonTax,
    total: perPersonTotal,
    items: bill.items, // Everyone shares all items in equal split
  }));
}

/**
 * Calculate by-item split (items assigned to specific people)
 */
export function calculateByItemSplit(bill: Bill): SplitResult[] {
  const subtotal = bill.items.reduce((sum, item) => sum + item.amount, 0);

  return bill.participants.map((participant) => {
    // Get items assigned to this participant
    const assignedItems = bill.items.filter(
      (item) =>
        item.assigned_to &&
        item.assigned_to.includes(participant.id)
    );

    // Calculate their share of the subtotal
    let participantSubtotal = 0;
    assignedItems.forEach((item) => {
      const shareCount = item.assigned_to?.length || 1;
      participantSubtotal += item.amount / shareCount;
    });

    // Calculate their share of tip and tax (proportional to their subtotal)
    const participantRatio = subtotal > 0 ? participantSubtotal / subtotal : 0;
    const participantTip = bill.tip * participantRatio;
    const participantTax = bill.tax * participantRatio;
    const participantTotal = participantSubtotal + participantTip + participantTax;

    return {
      participantId: participant.id,
      participantName: participant.name,
      subtotal: participantSubtotal,
      tipShare: participantTip,
      taxShare: participantTax,
      total: participantTotal,
      items: assignedItems,
    };
  });
}

/**
 * Calculate custom split (manually specified amounts per person)
 * This is a placeholder - custom splits would need additional data
 */
export function calculateCustomSplit(
  bill: Bill,
  customAmounts: Record<string, number>
): SplitResult[] {
  const subtotal = bill.items.reduce((sum, item) => sum + item.amount, 0);

  return bill.participants.map((participant) => {
    const participantSubtotal = customAmounts[participant.id] || 0;
    const participantRatio = subtotal > 0 ? participantSubtotal / subtotal : 0;
    const participantTip = bill.tip * participantRatio;
    const participantTax = bill.tax * participantRatio;
    const participantTotal = participantSubtotal + participantTip + participantTax;

    return {
      participantId: participant.id,
      participantName: participant.name,
      subtotal: participantSubtotal,
      tipShare: participantTip,
      taxShare: participantTax,
      total: participantTotal,
      items: [], // Custom split doesn't track items per person
    };
  });
}

/**
 * Main bill split calculator
 */
export function calculateBillSplit(bill: Bill): SplitResult[] {
  switch (bill.split_method) {
    case 'by_item':
      return calculateByItemSplit(bill);
    case 'custom':
      // For custom, we'd need additional data - default to equal for now
      return calculateEqualSplit(bill);
    case 'equal':
    default:
      return calculateEqualSplit(bill);
  }
}

/**
 * Format currency for display
 */
export function formatCurrencyForBill(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Calculate bill totals
 */
export function calculateBillTotals(bill: Bill) {
  const subtotal = bill.items.reduce((sum, item) => sum + item.amount, 0);
  const total = subtotal + bill.tip + bill.tax;

  return {
    subtotal,
    tip: bill.tip,
    tax: bill.tax,
    total,
  };
}
