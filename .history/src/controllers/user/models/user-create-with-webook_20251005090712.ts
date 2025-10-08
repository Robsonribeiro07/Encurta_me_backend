export interface ClerkWebhookPayload {
  data: {
    primary_email_address_id: string
    id: string
    email_addresses: string[]
    first_name: string
    last_name: string
    [key: string]: unknown
  }
  event_attributes: {
    http_request: { client_ip: string; user_agent: string }
    [key: string]: unknown
  }
  [key: string]: unknown
}
