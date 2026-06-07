import { z } from "zod";

 const applicationPortalSchema = z.object({
  socialSecurityNumber: z.coerce
    .number()
    .int()
    .refine(
      (val) => /^[0-9]{9}$/.test(String(val)),
      "Social Security Number must be exactly 9 digits"
    ),

  birthDay: z.coerce
    .number()
    .int()
    .refine(
      (val) => /^[0-9]{8}$/.test(String(val)),
      "Birthday must be in YYYYMMDD format (8 digits)"
    ),

  zipCode: z.coerce
    .number()
    .int()
    .refine(
      (val) => /^[0-9]{5}$/.test(String(val)),
      "ZIP Code must be exactly 5 digits"
    ),
});

export default applicationPortalSchema
