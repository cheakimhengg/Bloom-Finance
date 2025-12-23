'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckSquare, Edit3, Trash2, Tag } from 'lucide-react';

export function BulkActionsCard() {
  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5" />
          Bulk Actions
        </CardTitle>
        <CardDescription>
          Manage multiple transactions at once
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm">
          Select multiple transactions and perform actions on all of them simultaneously.
          Save time on repetitive tasks!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="flex items-center gap-2 p-3 rounded-lg border bg-background">
            <Edit3 className="h-4 w-4 text-blue-500" />
            <div className="text-sm">
              <div className="font-medium">Bulk Edit</div>
              <div className="text-muted-foreground">Change category, add notes</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg border bg-background">
            <Tag className="h-4 w-4 text-green-500" />
            <div className="text-sm">
              <div className="font-medium">Recategorize</div>
              <div className="text-muted-foreground">Update categories</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-lg border bg-background">
            <Trash2 className="h-4 w-4 text-red-500" />
            <div className="text-sm">
              <div className="font-medium">Bulk Delete</div>
              <div className="text-muted-foreground">Remove multiple at once</div>
            </div>
          </div>
        </div>

        <Button disabled className="w-full">
          <CheckSquare className="mr-2 h-4 w-4" />
          Enable Bulk Actions (Coming Soon)
        </Button>

        <div className="space-y-1 text-xs text-muted-foreground border-t pt-3">
          <p><strong>Coming soon features:</strong></p>
          <ul className="space-y-1 ml-4">
            <li>• Select all / Select by filter</li>
            <li>• Bulk edit categories</li>
            <li>• Bulk add notes</li>
            <li>• Bulk delete with confirmation</li>
            <li>• Undo bulk operations</li>
            <li>• Export selected transactions</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
