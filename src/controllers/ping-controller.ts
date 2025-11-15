import { Controller, Put, Route, Tags, Response } from 'tsoa'

@Route('')
@Tags('Ping')
export class PingController extends Controller {
  /**
   * Ping endpoint para manter Render acordado
   */
  @Put('/ping')
  @Response<null>(500, 'Internal server error')
  public async ping(): Promise<{ ok: boolean }> {
    this.setStatus(200)
    return { ok: true }
  }
}
