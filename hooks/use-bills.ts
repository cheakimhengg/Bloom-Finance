import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUserBills, getBillByShareToken } from '@/actions/bills.actions';

export interface Bill {
  id: string;
  user_id: string;
  name: string;
  total_amount: number;
  tip: number;
  tax: number;
  split_method: 'equal' | 'custom' | 'by_item';
  share_token: string;
  created_at: string;
  bill_participants?: Array<{
    id: string;
    name: string;
    email?: string;
  }>;
  bill_items?: Array<{
    id: string;
    description: string;
    amount: number;
    assigned_to?: string[];
  }>;
}

/**
 * Hook to fetch user's bills
 */
export function useBills() {
  return useQuery({
    queryKey: ['bills'],
    queryFn: async () => {
      const result = await getUserBills();
      if (result.error) {
        throw new Error(result.error);
      }
      return result.bills as Bill[];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook to fetch a bill by share token (for public access)
 */
export function useBillByShareToken(shareToken: string) {
  return useQuery({
    queryKey: ['bill', shareToken],
    queryFn: async () => {
      const result = await getBillByShareToken(shareToken);
      if (result.error) {
        throw new Error(result.error);
      }
      return result.bill as Bill;
    },
    enabled: !!shareToken,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
