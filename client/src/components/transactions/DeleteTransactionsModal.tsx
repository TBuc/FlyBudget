import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface DeleteTransactionsModalProps {
  isOpen: boolean;
  count: number;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteTransactionsModal({
  isOpen,
  count,
  onClose,
  onConfirm,
}: DeleteTransactionsModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Transactions" size="sm">
      <p className="text-sm text-text-secondary">
        Are you sure you want to delete <strong>{count}</strong> {count === 1 ? 'transaction' : 'transactions'}? This action cannot be undone.
      </p>
      <div className="flex justify-end gap-3 mt-6">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          Delete {count} {count === 1 ? 'transaction' : 'transactions'}
        </Button>
      </div>
    </Modal>
  );
}
