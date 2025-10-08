// controllers/RedirectController.ts
import { Controller, Get, Route, Path, Tags, Response } from 'tsoa'
import { ShortenedUrlModel } from '../models/shortened_urls-schema'

@Route('') // raiz, sem /api
@Tags('Redirect')
export class RedirectController extends Controller {
  /**
   * Redireciona para a URL original com base na URL encurtada
   * @param shortenedUrl A parte curta da URL
   */
  @Get('{shortenedUrl}')
  @Response<null>(500, 'Internal server error')
  public async redirect(@Path() shortenedUrl: string): Promise<void> {
    try {
      const urlDoc = await ShortenedUrlModel.findOne({ shortenedUrl }).exec()

      if (!urlDoc) {
        // se não achar, redireciona para encurta.me
        this.setStatus(302)
        this.setHeader('Location', 'https://encurta.me')
        return
      }

      urlDoc.clicks += 1
      await urlDoc.save()

      // redireciona para a URL original
      this.setStatus(302)
      this.setHeader('Location', urlDoc.originalUrl)
    } catch (error) {
      console.error('Error during redirection:', error)
      this.setStatus(500)
      return
    }
  }
}
