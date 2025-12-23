'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Repeat, Calendar } from 'lucide-react';

export function RecurringInfoCard() {
  return (
    <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Repeat className="h-5 w-5" />
          Recurring Transactions
        </CardTitle>
        <CardDescription>
          Automate your regular expenses and income
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm">
          Set up recurring transactions for bills, subscriptions, salary, and more.
          Never forget to log regular expenses again!
        </p>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span><strong>Monthly:</strong> Netflix, Rent, Utilities</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span><strong>Weekly:</strong> Groceries, Gas</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span><strong>Yearly:</strong> Insurance, Subscriptions</span>
          </div>
        </div>

        <Button disabled className="w-full">
          <Repeat className="mr-2 h-4 w-4" />
          Set Up Recurring Transactions (Coming Soon)
        </Button>

        <div className="space-y-1 text-xs text-muted-foreground border-t pt-3">
          <p><strong>Coming soon features:</strong></p>
          <ul className="space-y-1 ml-4">
            <li>• Automatic transaction creation</li>
            <li>• Custom frequency rules</li>
            <li>• Smart reminders before due dates</li>
            <li>• Edit upcoming occurrences</li>
            <li>• Pause/resume recurring items</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
