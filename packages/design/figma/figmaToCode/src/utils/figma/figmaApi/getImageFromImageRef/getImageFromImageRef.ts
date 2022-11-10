import fetch from 'node-fetch'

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
    const images: any = await fetch(
      `https://api.figma.com/v1/files/${props.figmaFileId}/images`,
      {
        headers: {
          'X-FIGMA-TOKEN': props.personalAccessToken,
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
