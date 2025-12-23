'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download, FileText, FileJson, Calendar, Database } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getExportData } from '@/actions/export.actions';
import { Input } from '@/components/ui/input';

interface ExportClientProps {
  currency: string;
  displayName: string;
}

export function ExportClient({ currency, displayName }: ExportClientProps) {
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState(false);
  const [dataType, setDataType] = useState<'transactions' | 'goals' | 'all'>('transactions');
  const [format, setFormat] = useState<'csv' | 'json'>('csv');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  function convertToCSV(data: any[], type: 'transactions' | 'goals'): string {
    if (data.length === 0) return '';

    if (type === 'transactions') {
      const headers = ['Date', 'Merchant', 'Category', 'Amount', 'Note', 'Source'];
      const rows = data.map((t) => [
        t.date,
        t.merchant_name,
        t.categories?.name || 'Uncategorized',
        t.amount,
        t.note || '',
        t.source,
      ]);

      return [
        headers.join(','),
        ...rows.map((row) =>
          row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
        ),
      ].join('\n');
    } else {
      const headers = ['Name', 'Goal Type', 'Target Amount', 'Current Amount', 'Completed', 'Journey Theme'];
      const rows = data.map((g) => [
        g.name,
        g.goal_type,
        g.target_amount,
        g.current_amount,
        g.completed ? 'Yes' : 'No',
        g.journey_theme,
      ]);

      return [
        headers.join(','),
        ...rows.map((row) =>
          row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
        ),
      ].join('\n');
    }
  }

  function downloadFile(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function handleExport() {
    setIsExporting(true);

    try {
      const result = await getExportData(dataType, {
        start: startDate || undefined,
        end: endDate || undefined,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Export failed',
          description: result.error,
        });
        return;
      }

      const timestamp = new Date().toISOString().split('T')[0];

      if (format === 'json') {
        const jsonContent = JSON.stringify(result.data, null, 2);
        downloadFile(
          jsonContent,
          `bloom-finance-${dataType}-${timestamp}.json`,
          'application/json'
        );
      } else {
        // CSV format
        if (dataType === 'transactions' && result.data?.transactions) {
          const csv = convertToCSV(result.data.transactions, 'transactions');
          downloadFile(
            csv,
            `bloom-finance-transactions-${timestamp}.csv`,
            'text/csv'
          );
        } else if (dataType === 'goals' && result.data?.goals) {
          const csv = convertToCSV(result.data.goals, 'goals');
          downloadFile(csv, `bloom-finance-goals-${timestamp}.csv`, 'text/csv');
        } else if (dataType === 'all') {
          // Export both as separate CSV files
          if (result.data?.transactions) {
            const transactionsCsv = convertToCSV(
              result.data.transactions,
              'transactions'
            );
            downloadFile(
              transactionsCsv,
              `bloom-finance-transactions-${timestamp}.csv`,
              'text/csv'
            );
          }
          if (result.data?.goals) {
            const goalsCsv = convertToCSV(result.data.goals, 'goals');
            downloadFile(
              goalsCsv,
              `bloom-finance-goals-${timestamp}.csv`,
              'text/csv'
            );
          }
        }
      }

      toast({
        title: 'Export successful! 📥',
        description: `Your ${dataType} data has been downloaded.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Export Data 📥</h1>
        <p className="text-muted-foreground">
          Download your financial data in CSV or JSON format
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Export Options */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Data Selection
              </CardTitle>
              <CardDescription>
                Choose what data you want to export
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Data Type</Label>
                <Select
                  value={dataType}
                  onValueChange={(value: 'transactions' | 'goals' | 'all') =>
                    setDataType(value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transactions">
                      Transactions Only
                    </SelectItem>
                    <SelectItem value="goals">Goals Only</SelectItem>
                    <SelectItem value="all">All Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Export Format</Label>
                <Select
                  value={format}
                  onValueChange={(value: 'csv' | 'json') => setFormat(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="csv">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        CSV (Spreadsheet)
                      </div>
                    </SelectItem>
                    <SelectItem value="json">
                      <div className="flex items-center gap-2">
                        <FileJson className="h-4 w-4" />
                        JSON (Raw Data)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {dataType === 'transactions' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Date Range (Optional)
                </CardTitle>
                <CardDescription>
                  Filter transactions by date range
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          <Button
            onClick={handleExport}
            disabled={isExporting}
            className="w-full"
            size="lg"
          >
            <Download className="mr-2 h-5 w-5" />
            {isExporting ? 'Exporting...' : 'Export Data'}
          </Button>
        </div>

        {/* Information */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About CSV Format</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                CSV (Comma-Separated Values) files can be opened in:
              </p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Microsoft Excel</li>
                <li>• Google Sheets</li>
                <li>• Apple Numbers</li>
                <li>• Any text editor</li>
              </ul>
              <p className="text-muted-foreground">
                Perfect for creating charts, pivot tables, and analysis.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>About JSON Format</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                JSON (JavaScript Object Notation) provides:
              </p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Complete data structure</li>
                <li>• All metadata included</li>
                <li>• Easy to import into other apps</li>
                <li>• Developer-friendly format</li>
              </ul>
              <p className="text-muted-foreground">
                Ideal for backups and data migration.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Privacy & Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Your data is exported directly from the database and downloaded
                to your device. No data is sent to third parties.
              </p>
              <p>
                Keep your exported files secure as they contain sensitive
                financial information.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
            <CardHeader>
              <CardTitle>🔮 Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>
                  📊 <strong>PDF Reports</strong> - Beautiful formatted reports
                </li>
                <li>
                  📧 <strong>Scheduled Exports</strong> - Automatic monthly
                  exports via email
                </li>
                <li>
                  ☁️ <strong>Cloud Backup</strong> - Automatic backups to Google
                  Drive/Dropbox
                </li>
                <li>
                  🔄 <strong>Import Data</strong> - Import from other finance
                  apps
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
