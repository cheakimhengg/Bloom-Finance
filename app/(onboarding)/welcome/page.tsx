import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function WelcomePage() {
  return (
    <Card className="text-center">
      <CardHeader className="space-y-4">
        <div className="text-6xl">🌱</div>
        <CardTitle className="text-3xl">Welcome to Bloom Finance!</CardTitle>
        <CardDescription className="text-lg">
          We're so excited to help you grow your financial confidence.
          Let's get you set up in just a few quick steps!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 text-left">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💰</div>
            <div>
              <h3 className="font-semibold">Track your spending</h3>
              <p className="text-sm text-muted-foreground">
                See where your money goes with emoji categories
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-2xl">🎯</div>
            <div>
              <h3 className="font-semibold">Set meaningful goals</h3>
              <p className="text-sm text-muted-foreground">
                Watch your progress grow with visual journeys
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-2xl">🎉</div>
            <div>
              <h3 className="font-semibold">Earn badges & rewards</h3>
              <p className="text-sm text-muted-foreground">
                Make financial wellness fun and rewarding
              </p>
            </div>
          </div>
        </div>

        <Link href="/onboarding/currency">
          <Button size="lg" className="w-full">
            Let's Start Your Journey!
          </Button>
        </Link>

        <p className="text-xs text-muted-foreground">
          Takes less than 3 minutes • You can skip any step
        </p>
      </CardContent>
    </Card>
  );
}
