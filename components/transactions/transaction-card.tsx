'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2 } from 'lucide-react';
import { deleteTransaction } from '@/actions/transactions.actions';
import { useToast } from '@/hooks/use-toast';
import { formatCurrency } from '@/lib/utils/safe-to-spend';
import { EditTransactionModal } from './edit-transaction-modal';

interface Transaction {
  id: string;
  amount: number;
  merchant: string;
  date: string;
  note?: string;
  type: 'income' | 'expense';
  category: {
    name: string;
    emoji: string;
    color: string;
  };
  category_id?: string;
}

interface TransactionCardProps {
  transaction: Transaction & { category_id: string };
  currency?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function TransactionCard({
  transaction,
  currency = 'USD',
  onEdit,
  onDelete,
}: TransactionCardProps) {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    setIsDeleting(true);

    try {
      const result = await deleteTransaction(transaction.id);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to delete',
          description: result.error,
        });
      } else {
        toast({
          title: 'Transaction deleted',
          description: 'The transaction has been removed.',
        });

        if (onDelete) {
          onDelete();
        }
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setIsDeleting(false);
    }
  }

  const formattedDate = new Date(transaction.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  function handleEditClick() {
    if (onEdit) {
      onEdit();
    } else {
      setShowEditModal(true);
    }
  }

  function handleEditSuccess() {
    if (onDelete) {
      onDelete(); // Refresh the list
    }
  }

  return (
    <>
      <Card className="hover:bg-muted/50 transition-smooth hover:shadow-md">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl"
                style={{ backgroundColor: `${transaction.category.color}20` }}
              >
                {transaction.category.emoji}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium truncate">{transaction.merchant}</h4>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {transaction.category.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{formattedDate}</span>
                  {transaction.note && (
                    <>
                      <span>•</span>
                      <span className="truncate">{transaction.note}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div
                className={`text-lg font-semibold ${
                  transaction.type === 'income'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {formatCurrency(transaction.amount, currency)}
              </div>

              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleEditClick}
                  disabled={isDeleting}
                  className="h-8 w-8"
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="h-8 w-8 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <EditTransactionModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        transaction={{
          id: transaction.id,
          type: transaction.type,
          amount: transaction.amount,
          merchant: transaction.merchant,
          category_id: transaction.category_id,
          date: transaction.date,
          note: transaction.note,
        }}
        onSuccess={handleEditSuccess}
      />
    </>
  );
}
