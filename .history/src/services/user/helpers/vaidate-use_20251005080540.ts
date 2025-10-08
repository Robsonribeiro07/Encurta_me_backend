import { z } from 'zod'

export const ValidateUser = z.object({
  email: z.string().nonempty({ message: 'Email is required' }).email(),
})
