import { z } from "zod";

const checkingAccountSchema = z.object({
  accountNumber: z
    .coerce.string()
    .regex(/^[0-9]+$/, "Account number must contain only digits.")
    .min(6, "Account number must be at least 6 digits.")
    .max(17, "Account number cannot exceed 17 digits."),

  accountNumberConfirmation: z
    .coerce.string()
    .regex(/^[0-9]+$/, "Account number confirmation must contain only digits."),

  bankName: z
    .coerce.string()
    .min(2, "Bank name is required."),

  routingNumber: z
    .coerce.string()
    .regex(/^[0-9]{9}$/, "Routing number must be exactly 9 digits."),

  bankState: z
    .coerce.string()
    .min(2, "State name is required."),
})
  .refine(
    (data) => data.accountNumber === data.accountNumberConfirmation,
    {
      message: "Account numbers do not match.",
      path: ["accountNumberConfirmation"],
    }
  );

export default checkingAccountSchema;
