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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createCategory, updateCategory, deleteCategory } from '@/actions/categories.actions';
import Link from 'next/link';

interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  type: 'income' | 'expense';
  is_custom: boolean;
}

interface CategoriesClientProps {
  defaultCategories: Category[];
  customCategories: Category[];
}

const colorOptions = [
  { value: '#10B981', label: 'Green' },
  { value: '#3B82F6', label: 'Blue' },
  { value: '#EF4444', label: 'Red' },
  { value: '#F59E0B', label: 'Orange' },
  { value: '#8B5CF6', label: 'Purple' },
  { value: '#EC4899', label: 'Pink' },
  { value: '#6B7280', label: 'Gray' },
  { value: '#14B8A6', label: 'Teal' },
];

const emojiOptions = [
  '💰', '🏠', '🚗', '🍔', '🎮', '🎬', '✈️', '🏥',
  '📚', '👕', '⚡', '💳', '🎁', '🏋️', '🐕', '🌳',
  '💼', '📱', '🎨', '🎵', '☕', '🍕', '🎓', '🏖️',
];

export function CategoriesClient({
  defaultCategories,
  customCategories,
}: CategoriesClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    emoji: '💰',
    color: '#10B981',
    type: 'expense' as 'income' | 'expense',
  });

  function handleEdit(category: Category) {
    setFormData({
      name: category.name,
      emoji: category.emoji,
      color: category.color,
      type: category.type,
    });
    setEditCategory(category);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await createCategory(formData);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to create category',
          description: result.error,
        });
      } else {
        toast({
          title: 'Category created! ✅',
          description: `${formData.emoji} ${formData.name} has been added.`,
        });
        setShowCreateModal(false);
        setFormData({
          name: '',
          emoji: '💰',
          color: '#10B981',
          type: 'expense',
        });
        router.refresh();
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

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editCategory) return;

    setIsLoading(true);

    try {
      const result = await updateCategory(editCategory.id, {
        name: formData.name,
        emoji: formData.emoji,
        color: formData.color,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to update category',
          description: result.error,
        });
      } else {
        toast({
          title: 'Category updated! ✅',
          description: `${formData.emoji} ${formData.name} has been updated.`,
        });
        setEditCategory(null);
        setFormData({
          name: '',
          emoji: '💰',
          color: '#10B981',
          type: 'expense',
        });
        router.refresh();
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

  async function handleDelete(category: Category) {
    if (!confirm(`Delete "${category.name}"? This cannot be undone.`)) {
      return;
    }

    setIsLoading(true);

    try {
      const result = await deleteCategory(category.id);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to delete category',
          description: result.error,
        });
      } else {
        toast({
          title: 'Category deleted',
          description: `${category.emoji} ${category.name} has been removed.`,
        });
        router.refresh();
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">Categories</h1>
          </div>
          <p className="text-muted-foreground">
            Manage your transaction categories
          </p>
        </div>

        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Category
        </Button>
      </div>

      {/* Custom Categories */}
      {customCategories.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Custom Categories</CardTitle>
            <CardDescription>
              Categories you've created for personalized tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {customCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-full text-xl"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      {category.emoji}
                    </div>
                    <div>
                      <div className="font-medium">{category.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {category.type === 'income' ? '💰 Income' : '💸 Expense'}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(category)}
                      disabled={isLoading}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(category)}
                      disabled={isLoading}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Default Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Default Categories</CardTitle>
          <CardDescription>
            Built-in categories available to all users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            {defaultCategories.map((category) => (
              <div
                key={category.id}
                className="flex items-center gap-3 p-3 rounded-lg border"
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xl"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  {category.emoji}
                </div>
                <div>
                  <div className="font-medium">{category.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {category.type === 'income' ? '💰 Income' : '💸 Expense'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Modal */}
      <Dialog
        open={showCreateModal || !!editCategory}
        onOpenChange={(open) => {
          if (!open) {
            setShowCreateModal(false);
            setEditCategory(null);
            setFormData({
              name: '',
              emoji: '💰',
              color: '#10B981',
              type: 'expense',
            });
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editCategory ? 'Edit Category' : 'Create Category'}
            </DialogTitle>
            <DialogDescription>
              {editCategory
                ? 'Update your custom category'
                : 'Add a new category for your transactions'}
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={editCategory ? handleUpdate : handleCreate}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Category Name</Label>
              <Input
                id="name"
                placeholder="e.g., Groceries"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label>Emoji</Label>
              <div className="grid grid-cols-8 gap-2">
                {emojiOptions.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setFormData({ ...formData, emoji })}
                    className={`h-10 w-10 rounded-lg border-2 text-xl transition-colors ${
                      formData.emoji === emoji
                        ? 'border-primary bg-primary/10'
                        : 'border-muted hover:border-primary/50'
                    }`}
                    disabled={isLoading}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="color">Color</Label>
              <Select
                value={formData.color}
                onValueChange={(value) =>
                  setFormData({ ...formData, color: value })
                }
                disabled={isLoading}
              >
                <SelectTrigger id="color">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {colorOptions.map((color) => (
                    <SelectItem key={color.value} value={color.value}>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-4 w-4 rounded-full"
                          style={{ backgroundColor: color.value }}
                        />
                        {color.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {!editCategory && (
              <div className="space-y-2">
                <Label>Type</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'expense' })}
                    className={`rounded-lg border-2 p-3 transition-colors ${
                      formData.type === 'expense'
                        ? 'border-red-500 bg-red-50 dark:bg-red-950'
                        : 'border-muted hover:border-red-300'
                    }`}
                    disabled={isLoading}
                  >
                    <div className="text-2xl">💸</div>
                    <div className="text-sm font-medium">Expense</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'income' })}
                    className={`rounded-lg border-2 p-3 transition-colors ${
                      formData.type === 'income'
                        ? 'border-green-500 bg-green-50 dark:bg-green-950'
                        : 'border-muted hover:border-green-300'
                    }`}
                    disabled={isLoading}
                  >
                    <div className="text-2xl">💰</div>
                    <div className="text-sm font-medium">Income</div>
                  </button>
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowCreateModal(false);
                  setEditCategory(null);
                  setFormData({
                    name: '',
                    emoji: '💰',
                    color: '#10B981',
                    type: 'expense',
                  });
                }}
                disabled={isLoading}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1">
                {isLoading
                  ? 'Saving...'
                  : editCategory
                  ? 'Update Category'
                  : 'Create Category'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
