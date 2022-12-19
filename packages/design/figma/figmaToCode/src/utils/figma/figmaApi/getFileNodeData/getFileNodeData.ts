import fetch from 'node-fetch'

export type GetFileNodeDataProps = {
  personalAccessToken: string
  figmaFileId: string
}

export default async function getFileNodeData(props: GetFileNodeDataProps) {
  if (!Boolean(props.personalAccessToken)) {
    throw new Error('Missing FIGMA_API_PERSONAL_ACCESS_TOKEN in .env.local')
  }

  const fileNodeData: any = await fetch(
    `https://api.figma.com/v1/files/${props.figmaFileId}`,
    {
      headers: {
        'X-FIGMA-TOKEN': props.personalAccessToken,
      },
    },
  ).then((d) => d.json())

  return { fileNodeData }
}
