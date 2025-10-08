import { z } from 'zod'

export const ValidateUser = z.object({
  email: z
    .string()
    .email()
    .refine((val) => !!val, {
      message: 'Email is required',
    }),
})
