import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { CategoryPicker } from './CategoryPicker';
import type { CategoryGroup } from '../../types';

interface EditCategoryModalProps {
  isOpen: boolean;
  count: number;
  groups: CategoryGroup[];
  onClose: () => void;
  onConfirm: (categoryId: string) => void;
}

export function EditCategoryModal({
  isOpen,
  count,
  groups,
  onClose,
  onConfirm,
}: EditCategoryModalProps) {
  const [categoryId, setCategoryId] = useState<string | null>(null);

  function handleConfirm() {
    if (!categoryId) return;
    onConfirm(categoryId);
    setCategoryId(null);
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Category" size="sm">
      <div className="space-y-4">
        <p className="text-sm text-text-secondary">
          Apply a new category to <strong>{count}</strong> {count === 1 ? 'transaction' : 'transactions'}:
        </p>
        <div className="py-2">
          <label className="block text-xs font-medium text-text-tertiary mb-1">Target Category</label>
          <div className="border border-border rounded-lg p-2 bg-surface-alt">
            <CategoryPicker
              value={categoryId}
              onChange={(id) => setCategoryId(id)}
              groups={groups}
              onClose={() => {}}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <Button variant="secondary" onClick={() => { setCategoryId(null); onClose(); }}>
          Cancel
        </Button>
        <Button
          variant="primary"
          disabled={!categoryId}
          onClick={handleConfirm}
        >
          Apply Category
        </Button>
      </div>
    </Modal>
  );
}
