export interface ClerkWebhookPayload {
  data: {
    id: string
    first_name?: string
    last_name?: string | null
    email_addresses?: {
      id?: string
      email_address?: string
      verification?: {
        status?: string
        [key: string]: unknown
      }
      [key: string]: unknown
    }[]
    [key: string]: unknown
  }
  type?: string
  [key: string]: unknown
}
