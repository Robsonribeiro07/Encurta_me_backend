import { create } from 'domain'
import { Response } from 'tsoa'

export const CommonResponses = {
  BadRequest: () => Response('400', 'Bad Request'),
  Unauthorized: () => Response('401', 'Unauthorized'),
  NotFound: () => Response('404', 'Not Found'),
  InternalError: () => Response('500', 'Internal Server Error'),
  created: () => Response('201', 'Created'),
}

export const UserResponses = {
  MissingFields: () => Response('400', 'Email and ID are required'),
  EmailExists: () => Response('401', 'Email already exists'),
}
