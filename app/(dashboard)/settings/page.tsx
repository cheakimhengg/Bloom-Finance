import { createClient } from '@/lib/supabase/server';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, User, CreditCard, Sparkles, Bell } from 'lucide-react';

export default async function SettingsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user?.id)
    .single();

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user?.id)
    .single();

  const tier = subscription?.tier || 'free';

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
            <Button variant="outline" disabled>
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">
              Display Name
            </div>
            <div className="text-lg">{profile?.display_name || 'Not set'}</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">
              Email
            </div>
            <div className="text-lg">{user?.email}</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">
              Currency
            </div>
            <div className="text-lg">{profile?.currency || 'USD'}</div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">
              Member Since
            </div>
            <div className="text-lg">
              {new Date(user?.created_at || '').toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </div>
          </div>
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
                Upgrade to Premium
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                You have access to all premium features! 🎉
              </p>

              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">
                  Billing Cycle
                </div>
                <div className="text-lg">
                  {subscription?.billing_cycle || 'Monthly'}
                </div>
              </div>

              <Button variant="outline" disabled className="w-full">
                Manage Billing
              </Button>
            </>
          )}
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
            <Button variant="outline" disabled>
              Configure
            </Button>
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
            <li>
              📥 <strong>Data Export</strong> - Download all your data
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
