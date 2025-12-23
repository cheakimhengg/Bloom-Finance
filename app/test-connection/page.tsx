import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function TestConnectionPage() {
  let connectionStatus = 'Unknown';
  let error = null;

  try {
    const supabase = await createClient();
    const { data, error: dbError } = await supabase.from('categories').select('count');

    if (dbError) {
      connectionStatus = 'Failed';
      error = dbError.message;
    } else {
      connectionStatus = 'Connected ✅';
    }
  } catch (e) {
    connectionStatus = 'Error';
    error = e instanceof Error ? e.message : 'Unknown error';
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Supabase Connection Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-sm font-medium text-muted-foreground">Status</div>
            <div className="text-lg font-semibold">{connectionStatus}</div>
          </div>

          {error && (
            <div>
              <div className="text-sm font-medium text-muted-foreground">Error</div>
              <div className="text-sm text-destructive">{error}</div>
            </div>
          )}

          <div>
            <div className="text-sm font-medium text-muted-foreground">Supabase URL</div>
            <div className="text-sm font-mono break-all">
              {process.env.NEXT_PUBLIC_SUPABASE_URL}
            </div>
          </div>

          <div className="pt-4 text-sm text-muted-foreground">
            If you see "Connected ✅", your Supabase setup is working correctly.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
