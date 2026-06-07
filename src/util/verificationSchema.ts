import z from "zod"


// ✅ Validation Schema
export const verificationSchema = z.any().superRefine((value,ctx) => {
       // 1️⃣ Check for empty input
    if (value === "" || value === null || value === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Verification code is required",
      });
      return;
    }


  // 2️⃣ Convert to number (handles string input)
    const numericValue = Number(value);

    // 3️⃣ Check for invalid numbers or non-numeric input
    if (isNaN(numericValue)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Verification code must contain only digits",
      });
      return;
    }

        // 5️⃣ Enforce length (example: at least 5 digits)
    if (String(numericValue).length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Verification code must be at least 5 digits",
      });
      return;
    }

})