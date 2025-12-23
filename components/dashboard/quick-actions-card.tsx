import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Plus, Target, Link2 } from 'lucide-react';

export function QuickActionsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions ⚡</CardTitle>
        <CardDescription>What would you like to do?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button className="w-full justify-start" variant="outline" disabled>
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
        <p className="pt-2 text-xs text-muted-foreground">
          These features will be available in Phase 5+
        </p>
      </CardContent>
    </Card>
  );
}
