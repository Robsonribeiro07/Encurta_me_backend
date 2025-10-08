export class HttpError extends Error {
  statusCode: number

  constructor(statusCode: number, message: string) {
    super(message)
    this.statusCode = statusCode
  }
}
export class BadRequestError extends HttpError {
  constructor(message: string) {
    super(400, message)
  }
}

export class NotFoundError extends HttpError {
  constructor(message: string) {
    super(404, message)
  }
}
export class ZodErrorRequest extends HttpError {
  constructor(error: { issues: any[] }) {
    const message = error.issues
      .map((issues: any) => {
        const path = issues.path.join(', ')
        const message = issues.message
        return `${path}: ${message}`
      })
      .join(', ')
    super(400, message)
  }
}
