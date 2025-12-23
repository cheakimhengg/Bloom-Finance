'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User, CreditCard, Sparkles, Bell, Check, X, Tags, Download } from 'lucide-react';
import { updateProfile } from '@/actions/settings.actions';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

interface SettingsClientProps {
  user: {
    email?: string;
    created_at?: string;
  };
  profile: {
    display_name?: string;
    currency?: string;
  };
  tier: string;
}

const currencies = [
  { value: 'USD', label: '🇺🇸 USD - US Dollar' },
  { value: 'EUR', label: '🇪🇺 EUR - Euro' },
  { value: 'GBP', label: '🇬🇧 GBP - British Pound' },
  { value: 'JPY', label: '🇯🇵 JPY - Japanese Yen' },
  { value: 'AUD', label: '🇦🇺 AUD - Australian Dollar' },
  { value: 'CAD', label: '🇨🇦 CAD - Canadian Dollar' },
  { value: 'CHF', label: '🇨🇭 CHF - Swiss Franc' },
  { value: 'CNY', label: '🇨🇳 CNY - Chinese Yuan' },
  { value: 'INR', label: '🇮🇳 INR - Indian Rupee' },
  { value: 'SGD', label: '🇸🇬 SGD - Singapore Dollar' },
];

export function SettingsClient({ user, profile, tier }: SettingsClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    displayName: profile.display_name || '',
    currency: profile.currency || 'USD',
  });

  async function handleSaveProfile() {
    setIsSaving(true);

    try {
      const result = await updateProfile({
        displayName: formData.displayName,
        currency: formData.currency,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to update profile',
          description: result.error,
        });
      } else {
        toast({
          title: 'Profile updated! ✅',
          description: 'Your changes have been saved.',
        });
        setIsEditingProfile(false);
        router.refresh();
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setIsSaving(false);
    }
  }

  function handleCancelEdit() {
    setFormData({
      displayName: profile.display_name || '',
      currency: profile.currency || 'USD',
    });
    setIsEditingProfile(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings ⚙️</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile
              </CardTitle>
              <CardDescription>Your account information</CardDescription>
            </div>
            {!isEditingProfile ? (
              <Button
                variant="outline"
                onClick={() => setIsEditingProfile(true)}
              >
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                >
                  <X className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                >
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditingProfile ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  placeholder="Your name"
                  value={formData.displayName}
                  onChange={(e) =>
                    setFormData({ ...formData, displayName: e.target.value })
                  }
                  disabled={isSaving}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={user.email || ''}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  Email cannot be changed
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={formData.currency}
                  onValueChange={(value) =>
                    setFormData({ ...formData, currency: value })
                  }
                  disabled={isSaving}
                >
                  <SelectTrigger id="currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency.value} value={currency.value}>
                        {currency.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">
                  Display Name
                </div>
                <div className="text-lg">
                  {profile.display_name || 'Not set'}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">
                  Email
                </div>
                <div className="text-lg">{user.email}</div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">
                  Currency
                </div>
                <div className="text-lg">
                  {currencies.find((c) => c.value === profile.currency)
                    ?.label || profile.currency}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">
                  Member Since
                </div>
                <div className="text-lg">
                  {new Date(user.created_at || '').toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Subscription
              </CardTitle>
              <CardDescription>Manage your plan</CardDescription>
            </div>
            <Badge
              variant={tier === 'premium' ? 'default' : 'secondary'}
              className="text-sm"
            >
              {tier === 'premium' ? '✨ Premium' : 'Free Plan'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {tier === 'free' ? (
            <>
              <p className="text-sm text-muted-foreground">
                You're currently on the free plan. Upgrade to premium for
                unlimited features!
              </p>

              <div className="space-y-3 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 p-4">
                <div className="font-semibold">Premium Features:</div>
                <ul className="space-y-2 text-sm">
                  <li>✨ Unlimited custom categories</li>
                  <li>🤖 AI-powered spending tips</li>
                  <li>📊 Advanced analytics & reports</li>
                  <li>🏦 Connect unlimited bank accounts</li>
                  <li>🎯 Unlimited goals with visual journeys</li>
                  <li>⚡ Priority support</li>
                </ul>
              </div>

              <Button disabled className="w-full">
                <CreditCard className="mr-2 h-4 w-4" />
                Upgrade to Premium (Coming Soon)
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                You have access to all premium features! 🎉
              </p>

              <Button variant="outline" disabled className="w-full">
                Manage Billing (Coming Soon)
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Tags className="h-5 w-5" />
                Categories
              </CardTitle>
              <CardDescription>
                Manage your transaction categories
              </CardDescription>
            </div>
            <Link href="/settings/categories">
              <Button variant="outline">Manage</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Create custom categories to organize your transactions exactly how
            you want. You can:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            <li>• Create unlimited custom categories</li>
            <li>• Choose custom emojis and colors</li>
            <li>• Edit or delete your categories</li>
            <li>• Separate income and expense categories</li>
          </ul>
        </CardContent>
      </Card>

      {/* Data Export */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Data Export
              </CardTitle>
              <CardDescription>
                Download your financial data
              </CardDescription>
            </div>
            <Link href="/export">
              <Button variant="outline">Export</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Export your transactions and goals in CSV or JSON format:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            <li>• Download all transactions</li>
            <li>• Export goals and progress</li>
            <li>• Choose CSV or JSON format</li>
            <li>• Filter by date range</li>
          </ul>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>
                Control what updates you receive
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Notification preferences will be available soon. You'll be able to
            customize:
          </p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            <li>• Bill reminders</li>
            <li>• Goal milestone celebrations</li>
            <li>• Weekly spending summaries</li>
            <li>• AI tip notifications</li>
          </ul>
        </CardContent>
      </Card>

      {/* Coming Soon */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
        <CardHeader>
          <CardTitle>🚀 More Settings Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              🌍 <strong>Language & Region</strong> - Localization support
            </li>
            <li>
              🎨 <strong>Theme Customization</strong> - Choose your color scheme
            </li>
            <li>
              🔔 <strong>Notification Preferences</strong> - Granular control
            </li>
            <li>
              🏦 <strong>Connected Accounts</strong> - Manage linked banks
            </li>
            <li>
              🔐 <strong>Security</strong> - Two-factor authentication
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
