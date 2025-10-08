export interface ClerkWebhookPayloadClean {
  data: {
    id: string
    primary_email_address_id?: string
    first_name?: string
    last_name?: string
    email_addresses?: {
      id?: string
      email_address?: string
      verification?: {
        status?: string
      }
    }[]
  }
  event_attributes?: {
    http_request?: {
      client_ip?: string
      user_agent?: string
    }
  }
  type?: string
}
