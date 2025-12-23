'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

interface CategoryPickerProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryPicker({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoryPickerProps) {
  const [showCustom, setShowCustom] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customEmoji, setCustomEmoji] = useState('');

  return (
    <div className="space-y-3">
      <Label>Category</Label>
      <div className="grid grid-cols-4 gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            className={`flex flex-col items-center gap-1 rounded-lg border-2 p-3 transition-colors ${
              selectedCategoryId === category.id
                ? 'border-primary bg-primary/10'
                : 'border-muted hover:border-primary/50'
            }`}
          >
            <span className="text-2xl">{category.emoji}</span>
            <span className="text-xs text-center">{category.name}</span>
          </button>
        ))}
      </div>

      {!showCustom ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowCustom(true)}
          className="w-full"
        >
          + Create Custom Category
        </Button>
      ) : (
        <div className="space-y-2 rounded-lg border p-3">
          <div className="space-y-2">
            <Label htmlFor="custom-emoji" className="text-sm">
              Emoji
            </Label>
            <Input
              id="custom-emoji"
              placeholder="😊"
              value={customEmoji}
              onChange={(e) => setCustomEmoji(e.target.value)}
              maxLength={2}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="custom-name" className="text-sm">
              Category Name
            </Label>
            <Input
              id="custom-name"
              placeholder="e.g., Hobby"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setShowCustom(false);
                setCustomName('');
                setCustomEmoji('');
              }}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                // TODO: Implement custom category creation
                // For now, just hide the form
                setShowCustom(false);
                setCustomName('');
                setCustomEmoji('');
              }}
              className="flex-1"
            >
              Add Category
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
