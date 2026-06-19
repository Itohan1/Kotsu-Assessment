import { useRef, useState } from "react";
import toast from "react-hot-toast";
import Input from "@/components/Input";
import { CameraIcon } from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectCurrentUser, updateProfile } from "@/store/features/authSlice";
import { initials } from "@/utils";

const splitName = (name: string) => {
  const parts = name.trim().split(/\s+/);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
};

interface ProfileFormProps {
  /** Called after a successful save (e.g. to close a modal). */
  onSaved?: () => void;
}

const ProfileForm = ({ onSaved }: ProfileFormProps) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const fileRef = useRef<HTMLInputElement>(null);

  const initial = user ? splitName(user.name) : { first: "", last: "" };
  const [firstName, setFirstName] = useState(initial.first);
  const [lastName, setLastName] = useState(initial.last);
  const [avatar, setAvatar] = useState<string | undefined>(user?.avatarUrl);

  if (!user) return null;

  const dirty =
    firstName.trim() !== initial.first ||
    lastName.trim() !== initial.last ||
    avatar !== user.avatarUrl;
  const canSave = firstName.trim() !== "" && lastName.trim() !== "" && dirty;

  const handlePickImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    dispatch(
      updateProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        avatarUrl: avatar,
      }),
    );
    toast.success("Profile updated");
    onSaved?.();
  };

  return (
    <div className="profile-form">
      <div className="profile-form__avatar">
        <span className="profile-form__avatar-circle">
          {avatar ? (
            <img src={avatar} alt="" className="profile-form__avatar-img" />
          ) : (
            <span className="profile-form__avatar-initials">
              {initials(user.name)}
            </span>
          )}
          <button
            type="button"
            className="profile-form__avatar-edit"
            onClick={() => fileRef.current?.click()}
            aria-label="Upload or edit profile image"
          >
            <CameraIcon size={16} />
          </button>
        </span>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handlePickImage}
        />
        <button
          type="button"
          className="profile-form__avatar-link"
          onClick={() => fileRef.current?.click()}
        >
          {avatar ? "Change photo" : "Upload photo"}
        </button>
      </div>

      <div className="profile-form__fields">
        <Input
          label="First name"
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <Input
          label="Last name"
          placeholder="Last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <button
          type="button"
          className="profile-form__save"
          onClick={handleSave}
          disabled={!canSave}
        >
          Save changes
        </button>
      </div>
    </div>
  );
};

export default ProfileForm;
