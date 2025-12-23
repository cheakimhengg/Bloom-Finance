'use client';

import { usePathname } from 'next/navigation';
import { Progress } from '@/components/ui/progress';

const steps = [
  { path: '/onboarding/welcome', label: 'Welcome', step: 1 },
  { path: '/onboarding/currency', label: 'Currency', step: 2 },
  { path: '/onboarding/bank-connect', label: 'Bank', step: 3 },
  { path: '/onboarding/first-goal', label: 'Goal', step: 4 },
];

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentStep =
    steps.find((s) => s.path === pathname)?.step || 1;
  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        {/* Progress Header */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Step {currentStep} of {steps.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between">
            {steps.map((step) => (
              <div
                key={step.path}
                className={`text-xs ${
                  step.step <= currentStep
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground'
                }`}
              >
                {step.label}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">{children}</div>
        </div>
      </div>
    </div>
  );
}
