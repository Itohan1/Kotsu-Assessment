import Modal from "@/components/Modal";
import { LockIcon, ShieldCheckIcon, UserIcon } from "@/components/icons";

interface KycRequiredModalProps {
  open: boolean;
  onClose: () => void;
  /** Take the user to the KYC/address details flow. */
  onComplete: () => void;
}

const KycRequiredModal = ({ open, onClose, onComplete }: KycRequiredModalProps) => (
  <Modal open={open} onClose={onClose} ariaLabel="Complete your KYC">
    <div className="kyc-modal">
      <span className="kyc-modal__badge" aria-hidden="true">
        <LockIcon size={34} />
      </span>

      <h2 className="kyc-modal__title">Complete your KYC</h2>
      <p className="kyc-modal__text">
        Complete KYC Address details to have access to these features.
      </p>

      <ul className="kyc-modal__list">
        <li>
          <span className="kyc-modal__icon" aria-hidden="true">
            <UserIcon size={20} />
          </span>
          <span>Add your profile and address details.</span>
        </li>
        <li>
          <span className="kyc-modal__icon" aria-hidden="true">
            <ShieldCheckIcon size={20} />
          </span>
          <span>Submit them to request verification.</span>
        </li>
        <li>
          <span className="kyc-modal__icon" aria-hidden="true">
            <LockIcon size={20} />
          </span>
          <span>Sending and transfers unlock once approved.</span>
        </li>
      </ul>

      <button type="button" className="kyc-modal__cta" onClick={onComplete}>
        Complete KYC
      </button>
      <button type="button" className="kyc-modal__dismiss" onClick={onClose}>
        Not now
      </button>
    </div>
  </Modal>
);

export default KycRequiredModal;
