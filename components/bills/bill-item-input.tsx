'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Plus, Users } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';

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

interface BillItemInputProps {
  items: BillItem[];
  participants: Participant[];
  splitMethod: 'equal' | 'custom' | 'by_item';
  onAddItem: (description: string, amount: number) => void;
  onUpdateItem: (id: string, updates: Partial<BillItem>) => void;
  onRemoveItem: (id: string) => void;
}

export function BillItemInput({
  items,
  participants,
  splitMethod,
  onAddItem,
  onUpdateItem,
  onRemoveItem,
}: BillItemInputProps) {
  const [newItemDescription, setNewItemDescription] = useState('');
  const [newItemAmount, setNewItemAmount] = useState('');

  function handleAddItem(e: React.FormEvent) {
    e.preventDefault();

    if (!newItemDescription.trim() || !newItemAmount) {
      return;
    }

    const amount = parseFloat(newItemAmount);
    if (isNaN(amount) || amount <= 0) {
      return;
    }

    onAddItem(newItemDescription.trim(), amount);
    setNewItemDescription('');
    setNewItemAmount('');
  }

  function toggleParticipantAssignment(itemId: string, participantId: string) {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    const assignedTo = item.assigned_to || [];
    const isAssigned = assignedTo.includes(participantId);

    if (isAssigned) {
      onUpdateItem(itemId, {
        assigned_to: assignedTo.filter((id) => id !== participantId),
      });
    } else {
      onUpdateItem(itemId, {
        assigned_to: [...assignedTo, participantId],
      });
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-semibold">Line Items</Label>
        <p className="text-sm text-muted-foreground">
          Add items from the bill
          {splitMethod === 'by_item' && ' and assign them to people'}
        </p>
      </div>

      {/* Add New Item Form */}
      <form onSubmit={handleAddItem} className="flex gap-2">
        <div className="flex-1 space-y-2">
          <Input
            placeholder="Item description (e.g., Caesar Salad)"
            value={newItemDescription}
            onChange={(e) => setNewItemDescription(e.target.value)}
          />
        </div>
        <div className="w-32 space-y-2">
          <Input
            type="number"
            placeholder="Amount"
            min="0.01"
            step="0.01"
            value={newItemAmount}
            onChange={(e) => setNewItemAmount(e.target.value)}
          />
        </div>
        <Button type="submit" size="icon" disabled={!newItemDescription.trim() || !newItemAmount}>
          <Plus className="h-4 w-4" />
        </Button>
      </form>

      {/* Items List */}
      {items.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
          <p>No items added yet</p>
          <p className="text-sm">Add items from the bill above</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 p-3 bg-muted rounded-lg"
            >
              <div className="flex-1">
                <div className="font-medium">{item.description}</div>
                <div className="text-sm text-muted-foreground">
                  ${item.amount.toFixed(2)}
                </div>
                {splitMethod === 'by_item' && item.assigned_to && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {item.assigned_to.length === 0 ? (
                      <span className="text-destructive">Unassigned</span>
                    ) : (
                      <span>
                        Assigned to:{' '}
                        {item.assigned_to
                          .map(
                            (pid) =>
                              participants.find((p) => p.id === pid)?.name || 'Unknown'
                          )
                          .join(', ')}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Assign to participants (by_item only) */}
              {splitMethod === 'by_item' && (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Users className="h-4 w-4 mr-1" />
                      Assign
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64">
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Assign to:</h4>
                      {participants.map((participant) => (
                        <div
                          key={participant.id}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            id={`${item.id}-${participant.id}`}
                            checked={item.assigned_to?.includes(participant.id)}
                            onCheckedChange={() =>
                              toggleParticipantAssignment(item.id, participant.id)
                            }
                          />
                          <label
                            htmlFor={`${item.id}-${participant.id}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {participant.name}
                          </label>
                        </div>
                      ))}
                      {participants.length === 0 && (
                        <p className="text-sm text-muted-foreground">
                          Add participants first
                        </p>
                      )}
                    </div>
                  </PopoverContent>
                </Popover>
              )}

              {/* Remove Item Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onRemoveItem(item.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
