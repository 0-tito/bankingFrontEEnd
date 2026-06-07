import { z } from "zod";

const savingsAccountSchema = z
  .object({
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

    savingsType: z
      .coerce.string()
      .min(2, "Please select a savings account type."),

    initialDeposit: z
      .coerce.number()
      .positive("Initial deposit must be greater than zero.")
      .max(1000000, "Deposit exceeds the allowed limit."),

  })
  .refine(
    (data) => data.accountNumber === data.accountNumberConfirmation,
    {
      message: "Account numbers do not match.",
      path: ["accountNumberConfirmation"],
    }
  );

export default savingsAccountSchema;
