import * as Yup from "yup";
import { PIN_LENGTH } from "@/constants";

export const emailSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address 'name@example.com'")
    .required("Email is required."),
});

export interface EmailFormValues {
  email: string;
}

const pinRule = Yup.string()
  .matches(new RegExp(`^\\d{${PIN_LENGTH}}$`), `Enter your ${PIN_LENGTH}-digit PIN.`)
  .required("PIN is required.");

export const pinSchema = Yup.object({ pin: pinRule });

export const createPinSchema = Yup.object({
  pin: pinRule,
  confirmPin: Yup.string()
    .oneOf([Yup.ref("pin")], "Those PINs don't match.")
    .required("Please confirm your PIN."),
});
