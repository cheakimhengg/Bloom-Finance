'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CategoryPicker } from './category-picker';
import { MerchantInput } from './merchant-input';
import { updateTransaction, getMerchantSuggestions } from '@/actions/transactions.actions';
import { createClient } from '@/lib/supabase/client';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  merchant: string;
  category_id: string;
  date: string;
  note?: string | null;
}

interface EditTransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction: Transaction | null;
  onSuccess?: () => void;
}

export function EditTransactionModal({
  open,
  onOpenChange,
  transaction,
  onSuccess,
}: EditTransactionModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Array<{
    id: string;
    name: string;
    emoji: string;
    color: string;
  }>>([]);
  const [merchantSuggestions, setMerchantSuggestions] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    type: 'expense' as 'income' | 'expense',
    amount: '',
    merchant: '',
    categoryId: '',
    date: new Date().toISOString().split('T')[0],
    note: '',
  });

  // Load transaction data when modal opens
  useEffect(() => {
    if (open && transaction) {
      setFormData({
        type: transaction.type,
        amount: transaction.amount.toString(),
        merchant: transaction.merchant,
        categoryId: transaction.category_id,
        date: transaction.date,
        note: transaction.note || '',
      });
    }
  }, [open, transaction]);

  // Fetch categories and merchant suggestions on mount
  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();

      // Fetch categories
      const { data: categoriesData } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (categoriesData) {
        setCategories(categoriesData);
      }

      // Fetch merchant suggestions
      const { data: merchants } = await getMerchantSuggestions();
      if (merchants) {
        setMerchantSuggestions(merchants);
      }
    }

    if (open) {
      fetchData();
    }
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!transaction) return;

    setIsLoading(true);

    try {
      const result = await updateTransaction(transaction.id, {
        type: formData.type,
        amount: parseFloat(formData.amount),
        merchant: formData.merchant,
        categoryId: formData.categoryId,
        date: formData.date,
        note: formData.note || undefined,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to update transaction',
          description: result.error,
        });
      } else {
        toast({
          title: 'Transaction updated! ✅',
          description: `Updated ${formData.merchant} transaction`,
        });

        onOpenChange(false);
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (!transaction) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Transaction ✏️</DialogTitle>
          <DialogDescription>
            Update the transaction details
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Transaction Type */}
          <div className="space-y-2">
            <Label>Type</Label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'expense' })}
                className={`rounded-lg border-2 p-3 transition-colors ${
                  formData.type === 'expense'
                    ? 'border-red-500 bg-red-50 dark:bg-red-950'
                    : 'border-muted hover:border-red-300'
                }`}
              >
                <div className="text-2xl">💸</div>
                <div className="text-sm font-medium">Expense</div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'income' })}
                className={`rounded-lg border-2 p-3 transition-colors ${
                  formData.type === 'income'
                    ? 'border-green-500 bg-green-50 dark:bg-green-950'
                    : 'border-muted hover:border-green-300'
                }`}
              >
                <div className="text-2xl">💰</div>
                <div className="text-sm font-medium">Income</div>
              </button>
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              required
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              disabled={isLoading}
            />
          </div>

          {/* Merchant */}
          <MerchantInput
            value={formData.merchant}
            onChange={(value) => setFormData({ ...formData, merchant: value })}
            suggestions={merchantSuggestions}
            disabled={isLoading}
          />

          {/* Category */}
          <CategoryPicker
            categories={categories}
            selectedCategoryId={formData.categoryId}
            onSelectCategory={(categoryId) =>
              setFormData({ ...formData, categoryId })
            }
          />

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              disabled={isLoading}
            />
          </div>

          {/* Note */}
          <div className="space-y-2">
            <Label htmlFor="note">Note (optional)</Label>
            <Textarea
              id="note"
              placeholder="Add a note..."
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              disabled={isLoading}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
