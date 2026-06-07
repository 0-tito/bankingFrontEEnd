import { z } from "zod";

const certificateOfDepositSchema = z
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

    depositAmount: z
      .coerce.number()
      .positive("Deposit amount must be greater than zero.")
      .min(500, "Minimum CD deposit is $500."),

    termLength: z
      .coerce.string()
      .min(1, "Please select a CD term.")
      .refine(
        (v) =>
          ["6-month", "12-month", "18-month", "24-month", "36-month"].includes(v),
        { message: "Invalid CD term selected." }
      ),

    interestOption: z
      .coerce.string()
      .min(1, "Please select an interest option.")
      .refine(
        (v) => ["reinvest", "monthly-payout"].includes(v),
        { message: "Invalid interest option." }
      ),
  })
  .refine(
    (data) => data.accountNumber === data.accountNumberConfirmation,
    {
      message: "Account numbers do not match.",
      path: ["accountNumberConfirmation"],
    }
  );

export default certificateOfDepositSchema;
