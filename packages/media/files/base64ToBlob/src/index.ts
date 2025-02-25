export type Base64ToBinaryProps = { base64: string }
/**
 * @example   const blobImage = await base64ToBlob({
    base64: `data:image;base64,${props.base64}`,
  })
 */
export default async function base64ToBlob(props: Base64ToBinaryProps) {
  const blob = await fetch(props.base64).then((res) => {
    return res.blob()
  })

  return blob
}
