import fetch from 'node-fetch'
// https://github.com/jonbern/fetch-retry
import withRetry from 'fetch-retry'

export type GetImageFromImageRefProps = {
  imageRef: string
  personalAccessToken: string
  figmaFileId: string
}

export default async function getImageFromImageRef(props: GetImageFromImageRefProps) {
  if (!props.imageRef) {
    return { imageUrl: undefined }
  }

  try {
    const fetchRetry = withRetry(fetch as any)
    const images: any = await fetchRetry(
      `https://api.figma.com/v1/files/${props.figmaFileId}/images`,
      {
        headers: {
          'X-FIGMA-TOKEN': props.personalAccessToken,
        },
        // wait 1 minute to try again in case rate limit hit
        retryDelay: 60000,
        retryOn: async function (attempt, error: any, response) {
          if (response) {
            const json = await response.clone().json()
            // Rate limit exceeded
            if (json.status === 429) {
              return true
            } else {
              return false
            }
          }

          if (error) {
            return false
          }

          if (attempt < 10) {
            return true
          }

          return false
        },
      },
    ).then((d) => d.json())

    if (images.err) {
      throw new Error(images.err)
    }

    const imageUrl = images.meta.images[props.imageRef]

    return { imageUrl }
  } catch (error) {
    throw new Error(error)
  }
}
