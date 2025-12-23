'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Plus, User, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Participant {
  id: string;
  name: string;
  email?: string;
}

interface ParticipantPickerProps {
  participants: Participant[];
  onAddParticipant: (name: string, email?: string) => void;
  onRemoveParticipant: (id: string) => void;
}

export function ParticipantPicker({
  participants,
  onAddParticipant,
  onRemoveParticipant,
}: ParticipantPickerProps) {
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');

  function handleAddParticipant(e: React.FormEvent) {
    e.preventDefault();

    if (!newName.trim()) {
      return;
    }

    onAddParticipant(
      newName.trim(),
      newEmail.trim() ? newEmail.trim() : undefined
    );
    setNewName('');
    setNewEmail('');
  }

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-base font-semibold">Participants</Label>
        <p className="text-sm text-muted-foreground">
          Add people who will split this bill (minimum 2)
        </p>
      </div>

      {/* Add New Participant Form */}
      <form onSubmit={handleAddParticipant} className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1 space-y-2">
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Name (e.g., John)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Email (optional)"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <Button type="submit" size="icon" disabled={!newName.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </form>

      {/* Participants List */}
      {participants.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
          <User className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No participants added yet</p>
          <p className="text-sm">Add at least 2 people to split the bill</p>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{participants.length} people</Badge>
            {participants.length < 2 && (
              <span className="text-xs text-destructive">
                Add at least {2 - participants.length} more
              </span>
            )}
          </div>

          {participants.map((participant) => (
            <div
              key={participant.id}
              className="flex items-center gap-3 p-3 bg-muted rounded-lg"
            >
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{participant.name}</div>
                {participant.email && (
                  <div className="text-sm text-muted-foreground">
                    {participant.email}
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onRemoveParticipant(participant.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {participants.length >= 2 && (
        <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-900 rounded-lg p-3">
          <p className="text-sm text-green-800 dark:text-green-200">
            ✓ Ready to proceed! You have {participants.length} participants.
          </p>
        </div>
      )}
    </div>
  );
}
