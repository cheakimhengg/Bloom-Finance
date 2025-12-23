import { createClient } from '@/lib/supabase/server';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Split, Camera, Share2 } from 'lucide-react';

export default async function BillSplitPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bill Split 🧾</h1>
          <p className="text-muted-foreground">
            Split bills fairly with friends using OCR
          </p>
        </div>

        <Button disabled>
          <Split className="mr-2 h-4 w-4" />
          Create Bill
        </Button>
      </div>

      {/* Empty State */}
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-6xl mb-4">🧾</div>
          <h3 className="text-lg font-semibold mb-2">No bills yet</h3>
          <p className="text-sm text-muted-foreground max-w-sm mb-4">
            Create your first bill and split it with friends. Snap a photo of
            the receipt and we'll handle the rest!
          </p>
          <Button disabled>
            <Split className="mr-2 h-4 w-4" />
            Create Your First Bill
          </Button>
        </CardContent>
      </Card>

      {/* Feature Preview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">OCR Scanning</CardTitle>
              <Camera className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Snap a photo of your receipt and our AI will automatically extract
              line items, amounts, and total.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Smart Splitting</CardTitle>
              <Split className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Split bills equally, by custom amounts, or assign specific items
              to each person. Your choice!
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Share Links</CardTitle>
              <Share2 className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Generate a public link to share with friends. No account needed
              for them to view what they owe!
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Coming Soon Banner */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <CardHeader>
          <CardTitle>🔮 Coming Soon: Bill Splitter</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              📸 <strong>OCR Receipt Scanning</strong> - Powered by OpenAI
              Vision or Grok Vision
            </li>
            <li>
              ➗ <strong>Flexible Split Methods</strong> - Equal, custom, or
              by-item splitting
            </li>
            <li>
              🔗 <strong>Public Share Links</strong> - Share via unique token,
              no login required
            </li>
            <li>
              💰 <strong>Who Paid What</strong> - Track who paid and who owes
              whom
            </li>
            <li>
              🧾 <strong>Bill History</strong> - Keep records of past splits
              with friends
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Example Bill Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Example: Dinner at Restaurant 🍽️</CardTitle>
          <CardDescription>How bill splitting would work</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Pizza Margherita</span>
              <span className="font-medium">$18.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Caesar Salad</span>
              <span className="font-medium">$12.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>2x Soft Drinks</span>
              <span className="font-medium">$8.00</span>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>$38.00</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-muted p-4 space-y-2">
            <div className="text-sm font-medium">Split equally (3 people):</div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>You</span>
                <span className="font-semibold">$12.67</span>
              </div>
              <div className="flex justify-between">
                <span>Alice</span>
                <span className="font-semibold">$12.67</span>
              </div>
              <div className="flex justify-between">
                <span>Bob</span>
                <span className="font-semibold">$12.66</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
