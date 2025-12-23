'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CreateBillModal } from '@/components/bills/create-bill-modal';
import { Plus, Receipt, Share2, Trash2 } from 'lucide-react';
import { useBills } from '@/hooks/use-bills';
import { deleteBill, generateShareLink } from '@/actions/bills.actions';
import { useToast } from '@/hooks/use-toast';
import { formatCurrencyForBill } from '@/lib/utils/bill-splitter';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BillSplitClientProps {
  currency: string;
}

export function BillSplitClient({ currency }: BillSplitClientProps) {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const { data: bills, isLoading } = useBills();
  const { toast } = useToast();

  async function handleGenerateShareLink(billId: string) {
    const result = await generateShareLink(billId);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Failed to generate link',
        description: result.error,
      });
    } else {
      // Copy to clipboard
      navigator.clipboard.writeText(result.shareLink!);
      toast({
        title: 'Share link copied! 📋',
        description: 'Share this link with your friends',
      });
    }
  }

  async function handleDeleteBill(billId: string, billName: string) {
    if (
      !confirm(`Are you sure you want to delete "${billName}"? This cannot be undone.`)
    ) {
      return;
    }

    const result = await deleteBill(billId);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Failed to delete bill',
        description: result.error,
      });
    } else {
      toast({
        title: 'Bill deleted',
        description: `"${billName}" has been deleted`,
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bill Splitter 💰</h1>
          <p className="text-muted-foreground">
            Split bills easily with friends and family
          </p>
        </div>
        <Button onClick={() => setCreateModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Bill
        </Button>
      </div>

      {/* Bills List */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="h-4 bg-muted rounded w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : bills && bills.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {bills.map((bill) => (
            <Card key={bill.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      <Receipt className="h-5 w-5" />
                      {bill.name}
                    </CardTitle>
                    <CardDescription>
                      Created {new Date(bill.created_at).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {bill.split_method === 'by_item'
                      ? 'By Item'
                      : bill.split_method}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Bill Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total:</span>
                    <span className="font-semibold text-lg">
                      {formatCurrencyForBill(bill.total_amount, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Participants:</span>
                    <span className="font-medium">
                      {bill.bill_participants?.length || 0} people
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">
                      {bill.bill_items?.length || 0} items
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleGenerateShareLink(bill.id)}
                  >
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteBill(bill.id, bill.name)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Receipt className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No bills yet</h3>
            <p className="text-muted-foreground mb-6 text-center max-w-md">
              Create your first bill to split expenses with friends and family
            </p>
            <Button onClick={() => setCreateModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Bill
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Create Bill Modal */}
      <CreateBillModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
      />
    </div>
  );
}
