import { Category } from '@/types';

export const CATEGORIES: Category[] = [
  { id: 'groceries', name: 'Groceries', icon: '🛒', color: '#10B981' },
  { id: 'dining', name: 'Dining', icon: '🍽️', color: '#F59E0B' },
  { id: 'transport', name: 'Transport', icon: '🚗', color: '#3B82F6' },
  { id: 'utilities', name: 'Utilities', icon: '💡', color: '#8B5CF6' },
  { id: 'rent', name: 'Rent', icon: '🏠', color: '#EC4899' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#EF4444' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#14B8A6' },
  { id: 'health', name: 'Health', icon: '💊', color: '#06B6D4' },
  { id: 'subscriptions', name: 'Subscriptions', icon: '📱', color: '#6366F1' },
  { id: 'other', name: 'Other', icon: '📝', color: '#6B7280' },
];

export const getCategoryById = (id: string): Category | undefined => {
  return CATEGORIES.find((cat) => cat.id === id);
};

export const getCategoryColor = (id: string): string => {
  return getCategoryById(id)?.color ?? '#6B7280';
};

export const getCategoryIcon = (id: string): string => {
  return getCategoryById(id)?.icon ?? '📝';
};
