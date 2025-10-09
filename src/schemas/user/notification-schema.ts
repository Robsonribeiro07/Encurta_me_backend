import z from 'zod'

export type NotificationType = 'info' | 'success' | 'warning' | 'error' | 'all' | 'read' | 'unread'
export const ValidCreateNotirficationParams = z
  .object({
    userId: z.string().min(1, 'userId is required'),
    message: z.string().min(1, 'message is required'),
    type: z.enum(['info', 'success', 'warning', 'error']).optional(),
    title: z.string().min(2, 'title must be at least 2 characters'),
    link: z.string().url().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  })
