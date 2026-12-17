import type { APIRoute } from 'astro'
import { buildJsonFeed, getFeedData } from '../lib/feed'

export const GET: APIRoute = async (context) => {
  const feed = buildJsonFeed(await getFeedData(context))

  return new Response(JSON.stringify(feed), {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60',
      'Content-Type': 'application/feed+json; charset=utf-8',
    },
  })
}
