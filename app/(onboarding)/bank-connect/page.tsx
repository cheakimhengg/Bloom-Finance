'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function BankConnectPage() {
  const router = useRouter();

  function handleSkip() {
    router.push('/onboarding/first-goal');
  }

  function handleConnect() {
    // TODO: Implement Plaid integration in future task
    // For now, just skip to next step
    router.push('/onboarding/first-goal');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Connect Your Bank 🏦</CardTitle>
        <CardDescription>
          Link your bank account to automatically track transactions (optional)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="rounded-lg bg-primary/10 p-4 space-y-2">
            <h3 className="font-semibold text-primary">
              Why connect your bank?
            </h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>✓ Automatic transaction tracking</li>
              <li>✓ Real-time balance updates</li>
              <li>✓ Save time on manual entry</li>
              <li>✓ Bank-level security (256-bit encryption)</li>
            </ul>
          </div>

          <div className="rounded-lg bg-muted p-4 space-y-2">
            <h3 className="font-semibold">Your privacy matters</h3>
            <p className="text-sm text-muted-foreground">
              We use Plaid to securely connect your bank. We never see your
              login credentials, and you can disconnect anytime.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <Button onClick={handleConnect} className="w-full" size="lg">
            Connect Bank Account
          </Button>
          <Button
            variant="ghost"
            onClick={handleSkip}
            className="w-full"
          >
            Skip for now - I'll add transactions manually
          </Button>
        </div>

        <Button
          variant="outline"
          onClick={() => router.back()}
          className="w-full"
        >
          Back
        </Button>
      </CardContent>
    </Card>
  );
}
