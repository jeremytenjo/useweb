import figmaApiFetchApi from '../figmaApiFetchApi/figmaApiFetchApi.js'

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
    const { figmaData: images } = await figmaApiFetchApi({
      url: `files/${props.figmaFileId}/images`,
      personalAccessToken: props.personalAccessToken,
    })

    const imageUrl = images.meta.images[props.imageRef]

    return { imageUrl }
  } catch (error) {
    throw new Error(error)
  }
}
