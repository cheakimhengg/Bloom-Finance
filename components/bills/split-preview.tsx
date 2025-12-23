'use client';

import { User } from 'lucide-react';
import {
  calculateBillSplit,
  formatCurrencyForBill,
  type Bill,
} from '@/lib/utils/bill-splitter';
import { Badge } from '@/components/ui/badge';

interface SplitPreviewProps {
  bill: Bill;
}

export function SplitPreview({ bill }: SplitPreviewProps) {
  const splitResults = calculateBillSplit(bill);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold mb-1">Split Preview</h3>
        <p className="text-sm text-muted-foreground">
          Here's how the bill will be split
        </p>
      </div>

      {/* Split Method Badge */}
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="capitalize">
          {bill.split_method === 'by_item' ? 'By Item' : bill.split_method} Split
        </Badge>
      </div>

      {/* Per-Person Breakdown */}
      <div className="space-y-3">
        {splitResults.map((result) => (
          <div
            key={result.participantId}
            className="bg-muted rounded-lg p-4 space-y-2"
          >
            {/* Participant Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">{result.participantName}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">
                  {formatCurrencyForBill(result.total)}
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div className="space-y-1 text-sm pl-13">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-medium">
                  {formatCurrencyForBill(result.subtotal)}
                </span>
              </div>
              {result.tipShare > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tip:</span>
                  <span className="font-medium">
                    {formatCurrencyForBill(result.tipShare)}
                  </span>
                </div>
              )}
              {result.taxShare > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax:</span>
                  <span className="font-medium">
                    {formatCurrencyForBill(result.taxShare)}
                  </span>
                </div>
              )}
            </div>

            {/* Items (for by-item split) */}
            {bill.split_method === 'by_item' && result.items.length > 0 && (
              <div className="mt-3 pt-3 border-t border-border">
                <div className="text-xs font-medium text-muted-foreground mb-2">
                  Their items:
                </div>
                <div className="space-y-1">
                  {result.items.map((item) => {
                    const shareCount = item.assigned_to?.length || 1;
                    const itemShare = item.amount / shareCount;
                    return (
                      <div
                        key={item.id}
                        className="flex justify-between text-xs"
                      >
                        <span>
                          {item.description}
                          {shareCount > 1 && (
                            <span className="text-muted-foreground ml-1">
                              (split {shareCount} ways)
                            </span>
                          )}
                        </span>
                        <span className="font-medium">
                          {formatCurrencyForBill(itemShare)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm text-muted-foreground">Total Bill</div>
            <div className="text-xs text-muted-foreground mt-1">
              Split {bill.participants.length} ways
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">
              {formatCurrencyForBill(
                bill.items.reduce((sum, item) => sum + item.amount, 0) +
                  bill.tip +
                  bill.tax
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
