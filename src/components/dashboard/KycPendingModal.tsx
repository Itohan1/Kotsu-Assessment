import Modal from "@/components/Modal";
import {
  ClockIcon,
  LockIcon,
  ShieldCheckIcon,
} from "@/components/icons";

interface KycPendingModalProps {
  open: boolean;
  onClose: () => void;
}

const KycPendingModal = ({ open, onClose }: KycPendingModalProps) => (
  <Modal open={open} onClose={onClose} ariaLabel="KYC verification pending">
    <div className="kyc-modal">
      <span className="kyc-modal__badge" aria-hidden="true">
        <ClockIcon size={34} />
      </span>

      <h2 className="kyc-modal__title">KYC verification pending</h2>
      <p className="kyc-modal__text">
        Your verification request is still under review. This feature stays
        locked until your KYC is approved.
      </p>

      <ul className="kyc-modal__list">
        <li>
          <span className="kyc-modal__icon" aria-hidden="true">
            <ShieldCheckIcon size={20} />
          </span>
          <span>Your details were submitted securely.</span>
        </li>
        <li>
          <span className="kyc-modal__icon" aria-hidden="true">
            <ClockIcon size={20} />
          </span>
          <span>Reviews are usually completed shortly.</span>
        </li>
        <li>
          <span className="kyc-modal__icon" aria-hidden="true">
            <LockIcon size={20} />
          </span>
          <span>Sending and transfers unlock once approved.</span>
        </li>
      </ul>

      <button type="button" className="kyc-modal__cta" onClick={onClose}>
        Got it
      </button>
    </div>
  </Modal>
);

export default KycPendingModal;
