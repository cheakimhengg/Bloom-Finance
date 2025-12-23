'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { createBill } from '@/actions/bills.actions';
import { BillItemInput } from './bill-item-input';
import { ParticipantPicker } from './participant-picker';
import { SplitPreview } from './split-preview';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface BillItem {
  id: string;
  description: string;
  amount: number;
  assigned_to?: string[];
}

interface Participant {
  id: string;
  name: string;
  email?: string;
}

interface CreateBillModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateBillModal({ open, onOpenChange }: CreateBillModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<'details' | 'items' | 'split' | 'preview'>('details');

  const [formData, setFormData] = useState({
    name: '',
    participants: [] as Participant[],
    items: [] as BillItem[],
    tip: 0,
    tax: 0,
    split_method: 'equal' as 'equal' | 'custom' | 'by_item',
  });

  // Calculate total amount from items
  const subtotal = formData.items.reduce((sum, item) => sum + item.amount, 0);
  const total = subtotal + formData.tip + formData.tax;

  function addParticipant(name: string, email?: string) {
    const newParticipant: Participant = {
      id: crypto.randomUUID(),
      name,
      email,
    };
    setFormData({
      ...formData,
      participants: [...formData.participants, newParticipant],
    });
  }

  function removeParticipant(id: string) {
    setFormData({
      ...formData,
      participants: formData.participants.filter((p) => p.id !== id),
      // Remove participant from item assignments
      items: formData.items.map((item) => ({
        ...item,
        assigned_to: item.assigned_to?.filter((pid) => pid !== id),
      })),
    });
  }

  function addItem(description: string, amount: number) {
    const newItem: BillItem = {
      id: crypto.randomUUID(),
      description,
      amount,
      assigned_to: formData.split_method === 'by_item' ? [] : undefined,
    };
    setFormData({
      ...formData,
      items: [...formData.items, newItem],
    });
  }

  function updateItem(id: string, updates: Partial<BillItem>) {
    setFormData({
      ...formData,
      items: formData.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    });
  }

  function removeItem(id: string) {
    setFormData({
      ...formData,
      items: formData.items.filter((item) => item.id !== id),
    });
  }

  async function handleSubmit() {
    // Validation
    if (!formData.name.trim()) {
      toast({
        variant: 'destructive',
        title: 'Bill name required',
        description: 'Please enter a name for this bill.',
      });
      return;
    }

    if (formData.participants.length < 2) {
      toast({
        variant: 'destructive',
        title: 'Not enough participants',
        description: 'You need at least 2 people to split a bill.',
      });
      return;
    }

    if (formData.items.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No items added',
        description: 'Please add at least one line item to the bill.',
      });
      return;
    }

    // Check for by_item split validation
    if (formData.split_method === 'by_item') {
      const unassignedItems = formData.items.filter(
        (item) => !item.assigned_to || item.assigned_to.length === 0
      );
      if (unassignedItems.length > 0) {
        toast({
          variant: 'destructive',
          title: 'Unassigned items',
          description: 'Please assign all items to participants for by-item split.',
        });
        return;
      }
    }

    setIsLoading(true);

    try {
      const result = await createBill({
        name: formData.name,
        total_amount: total,
        tip: formData.tip,
        tax: formData.tax,
        participants: formData.participants,
        items: formData.items,
        split_method: formData.split_method,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to create bill',
          description: result.error,
        });
      } else {
        toast({
          title: 'Bill created! 🎉',
          description: `Share link: ${result.shareLink}`,
        });

        // Reset form
        setFormData({
          name: '',
          participants: [],
          items: [],
          tip: 0,
          tax: 0,
          split_method: 'equal',
        });
        setCurrentStep('details');
        onOpenChange(false);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  function canProceed() {
    switch (currentStep) {
      case 'details':
        return formData.name.trim() !== '';
      case 'items':
        return formData.participants.length >= 2;
      case 'split':
        return formData.items.length > 0;
      case 'preview':
        return true;
      default:
        return false;
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Split a Bill 💰</DialogTitle>
          <DialogDescription>
            Create a new bill and split it with friends
          </DialogDescription>
        </DialogHeader>

        <Tabs value={currentStep} onValueChange={(v) => setCurrentStep(v as typeof currentStep)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="items" disabled={!formData.name.trim()}>
              People
            </TabsTrigger>
            <TabsTrigger
              value="split"
              disabled={formData.participants.length < 2}
            >
              Items
            </TabsTrigger>
            <TabsTrigger value="preview" disabled={formData.items.length === 0}>
              Preview
            </TabsTrigger>
          </TabsList>

          {/* Step 1: Bill Details */}
          <TabsContent value="details" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="bill-name">Bill Name</Label>
              <Input
                id="bill-name"
                placeholder="Dinner at Olive Garden"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                disabled={isLoading}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tip">Tip ($)</Label>
                <Input
                  id="tip"
                  type="number"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={formData.tip || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tip: parseFloat(e.target.value) || 0,
                    })
                  }
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tax">Tax ($)</Label>
                <Input
                  id="tax"
                  type="number"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={formData.tax || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tax: parseFloat(e.target.value) || 0,
                    })
                  }
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Split Method</Label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, split_method: 'equal' })
                  }
                  className={`rounded-lg border-2 p-3 transition-colors ${
                    formData.split_method === 'equal'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="text-2xl">⚖️</div>
                  <div className="text-xs font-medium mt-1">Equal</div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, split_method: 'by_item' })
                  }
                  className={`rounded-lg border-2 p-3 transition-colors ${
                    formData.split_method === 'by_item'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="text-2xl">📋</div>
                  <div className="text-xs font-medium mt-1">By Item</div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, split_method: 'custom' })
                  }
                  className={`rounded-lg border-2 p-3 transition-colors ${
                    formData.split_method === 'custom'
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  }`}
                >
                  <div className="text-2xl">✏️</div>
                  <div className="text-xs font-medium mt-1">Custom</div>
                </button>
              </div>
            </div>
          </TabsContent>

          {/* Step 2: Participants */}
          <TabsContent value="items" className="space-y-4 mt-4">
            <ParticipantPicker
              participants={formData.participants}
              onAddParticipant={addParticipant}
              onRemoveParticipant={removeParticipant}
            />
          </TabsContent>

          {/* Step 3: Line Items */}
          <TabsContent value="split" className="space-y-4 mt-4">
            <BillItemInput
              items={formData.items}
              participants={formData.participants}
              splitMethod={formData.split_method}
              onAddItem={addItem}
              onUpdateItem={updateItem}
              onRemoveItem={removeItem}
            />

            <div className="bg-muted rounded-lg p-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              {formData.tip > 0 && (
                <div className="flex justify-between text-sm mt-1">
                  <span>Tip:</span>
                  <span className="font-medium">${formData.tip.toFixed(2)}</span>
                </div>
              )}
              {formData.tax > 0 && (
                <div className="flex justify-between text-sm mt-1">
                  <span>Tax:</span>
                  <span className="font-medium">${formData.tax.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold mt-2 pt-2 border-t border-border">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </TabsContent>

          {/* Step 4: Preview Split */}
          <TabsContent value="preview" className="space-y-4 mt-4">
            <SplitPreview
              bill={{
                items: formData.items,
                participants: formData.participants,
                tip: formData.tip,
                tax: formData.tax,
                split_method: formData.split_method,
              }}
            />
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4 border-t">
          {currentStep !== 'details' && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const steps = ['details', 'items', 'split', 'preview'] as const;
                const currentIndex = steps.indexOf(currentStep);
                if (currentIndex > 0) {
                  setCurrentStep(steps[currentIndex - 1] as typeof currentStep);
                }
              }}
              disabled={isLoading}
            >
              Back
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFormData({
                name: '',
                participants: [],
                items: [],
                tip: 0,
                tax: 0,
                split_method: 'equal',
              });
              setCurrentStep('details');
              onOpenChange(false);
            }}
            disabled={isLoading}
            className="ml-auto"
          >
            Cancel
          </Button>
          {currentStep !== 'preview' ? (
            <Button
              onClick={() => {
                const steps = ['details', 'items', 'split', 'preview'] as const;
                const currentIndex = steps.indexOf(currentStep);
                if (currentIndex < steps.length - 1) {
                  setCurrentStep(steps[currentIndex + 1] as typeof currentStep);
                }
              }}
              disabled={!canProceed() || isLoading}
            >
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Bill'}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
