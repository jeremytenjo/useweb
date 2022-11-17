import fetch from 'node-fetch'
// https://github.com/jonbern/fetch-retry
import withRetry from 'fetch-retry'

import log from '../../../../../../../../../devtools/utils/log.js'

export type FigmaApiFetchApiProps = { url: string; personalAccessToken: string }

export default async function figmaApiFetchApi(props: FigmaApiFetchApiProps) {
  try {
    const fetchRetry = withRetry(fetch as any)
    // https://www.figma.com/developers/api
    const figmaData: any = await fetchRetry(`https://api.figma.com/v1/${props.url}`, {
      headers: {
        'X-FIGMA-TOKEN': props.personalAccessToken,
      },
      // wait 1 minute to try again in case rate limit hit
      retryDelay: 60000,
      retryOn: async function (attempt, error, response) {
        if (attempt > 4) return false

        if (response) {
          // Rate limit exceeded
          if (response.status === 429) {
            return true
          } else {
            return false
          }
        }

        if (error) {
          return false
        }

        return false
      },
    }).then((d) => d.json())

    const error = figmaData.err || figmaData.error
    if (error) {
      log.error(figmaData)
    }

    return { figmaData }
  } catch (error) {
    throw new Error(error)
  }
}
