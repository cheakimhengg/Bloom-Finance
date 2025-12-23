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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Split, Plus, Trash2, Users, DollarSign } from 'lucide-react';

interface LineItem {
  id: string;
  description: string;
  amount: number;
}

interface Person {
  id: string;
  name: string;
}

interface BillSplitClientProps {
  currency: string;
}

export function BillSplitClient({ currency }: BillSplitClientProps) {
  const [billName, setBillName] = useState('');
  const [people, setPeople] = useState<Person[]>([
    { id: '1', name: 'You' },
    { id: '2', name: '' },
  ]);
  const [items, setItems] = useState<LineItem[]>([
    { id: '1', description: '', amount: 0 },
  ]);
  const [splitMethod, setSplitMethod] = useState<'equal' | 'custom'>('equal');
  const [tip, setTip] = useState(0);
  const [tax, setTax] = useState(0);

  function addPerson() {
    setPeople([...people, { id: Date.now().toString(), name: '' }]);
  }

  function removePerson(id: string) {
    if (people.length > 1) {
      setPeople(people.filter((p) => p.id !== id));
    }
  }

  function updatePerson(id: string, name: string) {
    setPeople(people.map((p) => (p.id === id ? { ...p, name } : p)));
  }

  function addItem() {
    setItems([...items, { id: Date.now().toString(), description: '', amount: 0 }]);
  }

  function removeItem(id: string) {
    if (items.length > 1) {
      setItems(items.filter((i) => i.id !== id));
    }
  }

  function updateItem(id: string, field: 'description' | 'amount', value: string | number) {
    setItems(
      items.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  }

  function handleReset() {
    setBillName('');
    setPeople([
      { id: '1', name: 'You' },
      { id: '2', name: '' },
    ]);
    setItems([{ id: '1', description: '', amount: 0 }]);
    setTip(0);
    setTax(0);
  }

  const subtotal = items.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const total = subtotal + Number(tip || 0) + Number(tax || 0);
  const perPerson = people.length > 0 ? total / people.length : 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Bill Split Calculator 🧾</h1>
          <p className="text-muted-foreground">
            Split bills fairly with friends
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <div className="space-y-6">
          {/* Bill Name */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bill Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="billName">Bill Name (optional)</Label>
                <Input
                  id="billName"
                  placeholder="e.g., Dinner at Restaurant"
                  value={billName}
                  onChange={(e) => setBillName(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* People */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    People ({people.length})
                  </CardTitle>
                  <CardDescription>Who's splitting this bill?</CardDescription>
                </div>
                <Button size="sm" onClick={addPerson}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {people.map((person, index) => (
                <div key={person.id} className="flex gap-2">
                  <Input
                    placeholder={index === 0 ? 'You' : `Person ${index + 1}`}
                    value={person.name}
                    onChange={(e) => updatePerson(person.id, e.target.value)}
                  />
                  {people.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePerson(person.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Line Items */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Items
                  </CardTitle>
                  <CardDescription>What's on the bill?</CardDescription>
                </div>
                <Button size="sm" onClick={addItem}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-2">
                  <Input
                    placeholder="Item description"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(item.id, 'description', e.target.value)
                    }
                    className="flex-1"
                  />
                  <Input
                    type="number"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    value={item.amount || ''}
                    onChange={(e) =>
                      updateItem(item.id, 'amount', parseFloat(e.target.value) || 0)
                    }
                    className="w-28"
                  />
                  {items.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Additional Charges */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Additional Charges</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tip">Tip</Label>
                  <Input
                    id="tip"
                    type="number"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    value={tip || ''}
                    onChange={(e) => setTip(parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tax">Tax</Label>
                  <Input
                    id="tax"
                    type="number"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    value={tax || ''}
                    onChange={(e) => setTax(parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Split className="h-5 w-5" />
                Bill Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatCurrency(subtotal)}</span>
                </div>
                {tip > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tip</span>
                    <span className="font-medium">{formatCurrency(tip)}</span>
                  </div>
                )}
                {tax > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">{formatCurrency(tax)}</span>
                  </div>
                )}
                <div className="border-t pt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-primary">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Split Method */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Split Method</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={splitMethod} onValueChange={(value: 'equal' | 'custom') => setSplitMethod(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equal">Split Equally</SelectItem>
                  <SelectItem value="custom">Custom Split (Coming Soon)</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Split Result */}
          {total > 0 && (
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
              <CardHeader>
                <CardTitle className="text-lg">Each Person Pays</CardTitle>
                <CardDescription>
                  {splitMethod === 'equal' ? 'Split equally' : 'Custom split'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {people.map((person) => (
                  <div
                    key={person.id}
                    className="flex justify-between items-center p-3 rounded-lg bg-background"
                  >
                    <span className="font-medium">
                      {person.name || `Person ${people.indexOf(person) + 1}`}
                    </span>
                    <span className="text-xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(perPerson)}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleReset} className="flex-1">
              Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <CardHeader>
          <CardTitle>🔮 Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              📸 <strong>OCR Receipt Scanning</strong> - Snap a photo and auto-fill items
            </li>
            <li>
              ➗ <strong>Custom Split</strong> - Assign specific items to people
            </li>
            <li>
              🔗 <strong>Share Links</strong> - Send calculation to friends
            </li>
            <li>
              💾 <strong>Save Bills</strong> - Keep history of past splits
            </li>
            <li>
              📊 <strong>Group Statistics</strong> - See who you split with most
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
