export interface ClerkWebhookPayload {
  data: {
    primary_email_address_id: string
    id: string
    email_addresses: {
      created_at: 1759666177608
      email_address: 'robsonrodriguez.007@gmail.com'
      id: 'idn_33e8SWJofS2Wgn8fqnCwzZnABWd'
      linked_to: [[Object]]
      matches_sso_connection: false
      object: 'email_address'
      reserved: false
      updated_at: 1759666183826
      verification: {
        attempts: null
        expire_at: null
        object: 'verification_from_oauth'
        status: 'verified'
        strategy: 'from_oauth_google'
      }
    }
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
