import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Target, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Hero Section */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
            Bloom Finance 🌱
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Your joyful money manager
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track spending, reach goals, and split bills with friends. All with
            a smile! 😊
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/signup">
            <Button size="lg" className="w-full sm:w-auto">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 rounded-lg border bg-card">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Smart Tracking</h3>
            <p className="text-sm text-muted-foreground">
              Track income and expenses with emoji categories and see where your
              money goes
            </p>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Visual Goals</h3>
            <p className="text-sm text-muted-foreground">
              Set savings goals with fun visual journeys. Watch your tree grow! 🌳
            </p>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Bill Splitting</h3>
            <p className="text-sm text-muted-foreground">
              Split bills with friends using OCR. Snap, split, done! 📸
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-sm text-muted-foreground">
          <p>
            Built with Next.js 15, React 19, and Supabase
          </p>
        </div>
      </div>
    </main>
  );
}
