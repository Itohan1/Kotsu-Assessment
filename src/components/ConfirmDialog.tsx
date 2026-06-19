import Modal from "@/components/Modal";
import Spinner from "@/components/Spinner";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog = ({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
  danger = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => (
  <Modal open={open} onClose={onCancel} ariaLabel={title}>
    <div className="confirm">
      <h2 className="confirm__title">{title}</h2>
      <p className="confirm__message">{message}</p>
      <div className="confirm__actions">
        <button
          type="button"
          className="confirm__btn confirm__btn--ghost"
          onClick={onCancel}
          disabled={loading}
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          className={`confirm__btn${danger ? " confirm__btn--danger" : " confirm__btn--primary"}`}
          onClick={onConfirm}
          disabled={loading}
        >
          {loading && <Spinner size={16} />}
          <span>{confirmLabel}</span>
        </button>
      </div>
    </div>
  </Modal>
);

export default ConfirmDialog;
