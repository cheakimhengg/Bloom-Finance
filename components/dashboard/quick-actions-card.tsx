'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Plus, Target, Link2 } from 'lucide-react';
import { AddTransactionModal } from '@/components/transactions/add-transaction-modal';

export function QuickActionsCard() {
  const [showAddTransaction, setShowAddTransaction] = useState(false);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions ⚡</CardTitle>
          <CardDescription>What would you like to do?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            className="w-full justify-start"
            variant="outline"
            onClick={() => setShowAddTransaction(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Transaction
          </Button>
          <Button className="w-full justify-start" variant="outline" disabled>
            <Target className="mr-2 h-4 w-4" />
            Create New Goal
          </Button>
          <Button className="w-full justify-start" variant="outline" disabled>
            <Link2 className="mr-2 h-4 w-4" />
            Link Bank Account
          </Button>
        </CardContent>
      </Card>

      <AddTransactionModal
        open={showAddTransaction}
        onOpenChange={setShowAddTransaction}
      />
    </>
  );
}
