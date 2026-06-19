import toast from "react-hot-toast";
import Modal from "@/components/Modal";
import { BankIcon, GlobeIcon } from "@/components/icons";

interface PaymentProviderModalProps {
  open: boolean;
  onClose: () => void;
}

const PaymentProviderModal = ({ open, onClose }: PaymentProviderModalProps) => (
  <Modal open={open} onClose={onClose} ariaLabel="Select payment provider">
    <h2 className="modal__title">Select Payment Provider</h2>

    <div className="provider__list">
      <button
        type="button"
        className="provider__row"
        onClick={() => {
          toast.success("Local Transfer selected");
          onClose();
        }}
      >
        <span className="provider__icon">
          <BankIcon size={22} />
        </span>
        <span className="provider__label">Local Transfer</span>
      </button>

      <button
        type="button"
        className="provider__row provider__row--disabled"
        disabled
        aria-disabled="true"
      >
        <span className="provider__icon">
          <GlobeIcon size={22} />
        </span>
        <span className="provider__label">International Transfer</span>
        <span className="provider__soon">Coming soon</span>
      </button>
    </div>
  </Modal>
);

export default PaymentProviderModal;
