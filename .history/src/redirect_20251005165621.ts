import { Router } from 'express'
import { ShortenedUrlModel } from './models/shortened_urls-schema'

const RedierectRouter = Router()

RedierectRouter.get('/:shortenedUrl', async (req, res) => {
  const { shortenedUrl } = req.params

  try {
    const urlDoc = await ShortenedUrlModel.findOne({ shortenedUrl }).exec()
    if (!urlDoc) return res.redirect('https://encurta.me')

    urlDoc.clicks += 1
    await urlDoc.save()

    return res.redirect(urlDoc.originalUrl)
  } catch (error) {
    console.error('Error during redirection:', error)
    return res.status(500).json({ message: 'Internal server error' })
  }
})
export default RedierectRouter
