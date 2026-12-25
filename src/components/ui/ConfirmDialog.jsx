import Modal from './Modal.jsx';
import Button from './Button.jsx';

/** Asks before something is removed. The confirm label names the action. */
export default function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel, cancelLabel = 'Keep it' }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title={title}
      footer={(close) => (
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => close()} data-autofocus>
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={() => close(onConfirm)}>
            {confirmLabel}
          </Button>
        </div>
      )}
    >
      <p className="text-mist-700">{description}</p>
    </Modal>
  );
}
