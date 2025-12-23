'use client';

import { use } from 'react';
import { useBillByShareToken } from '@/hooks/use-bills';
import { SplitPreview } from '@/components/bills/split-preview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Receipt, Calendar, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { formatCurrencyForBill } from '@/lib/utils/bill-splitter';

interface PageProps {
  params: Promise<{ share_token: string }>;
}

export default function PublicBillViewPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { data: bill, isLoading, error } = useBillByShareToken(resolvedParams.share_token);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast({
      title: 'Link copied! 📋',
      description: 'Share this link with your friends',
    });
    setTimeout(() => setCopied(false), 2000);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="animate-pulse">
            <CardHeader>
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/2 mt-2" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-3/4" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !bill) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Receipt className="h-16 w-16 text-destructive mb-4" />
              <h2 className="text-2xl font-bold mb-2">Bill Not Found</h2>
              <p className="text-muted-foreground text-center max-w-md">
                This bill doesn't exist or the link has expired.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-3xl flex items-center gap-3">
                  <Receipt className="h-8 w-8" />
                  {bill.name}
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Created {new Date(bill.created_at).toLocaleDateString()}
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyLink}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Link
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Bill Summary */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Total</div>
                <div className="text-2xl font-bold text-primary">
                  {formatCurrencyForBill(bill.total_amount)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">People</div>
                <div className="text-2xl font-bold">
                  {bill.bill_participants?.length || 0}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Items</div>
                <div className="text-2xl font-bold">
                  {bill.bill_items?.length || 0}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bill Items */}
        <Card>
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {bill.bill_items?.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-3 bg-muted rounded-lg"
                >
                  <span className="font-medium">{item.description}</span>
                  <span className="font-semibold">
                    {formatCurrencyForBill(item.amount)}
                  </span>
                </div>
              )) || (
                <p className="text-muted-foreground text-center py-4">
                  No items added
                </p>
              )}

              {(bill.tip > 0 || bill.tax > 0) && (
                <div className="border-t pt-3 mt-3 space-y-2">
                  {bill.tip > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tip:</span>
                      <span className="font-medium">
                        {formatCurrencyForBill(bill.tip)}
                      </span>
                    </div>
                  )}
                  {bill.tax > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax:</span>
                      <span className="font-medium">
                        {formatCurrencyForBill(bill.tax)}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Split Preview */}
        {bill.bill_participants && bill.bill_participants.length > 0 && (
          <SplitPreview
            bill={{
              items: bill.bill_items || [],
              participants: bill.bill_participants,
              tip: bill.tip,
              tax: bill.tax,
              split_method: bill.split_method,
            }}
          />
        )}

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Made with Bloom Finance Bill Splitter 💰</p>
        </div>
      </div>
    </div>
  );
}
