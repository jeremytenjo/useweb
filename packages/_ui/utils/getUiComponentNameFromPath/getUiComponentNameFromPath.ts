import assert from '@useweb/assert'

export type GetUiComponentNameFromPathProps = { filePath: string }

export default function getUiComponentNameFromPath(
  props: GetUiComponentNameFromPathProps,
) {
  assert<GetUiComponentNameFromPathProps>({ props, requiredProps: ['filePath'] })

  const fileSplit = props.filePath.split('src/')[1].split('/')
  const name = fileSplit[fileSplit.length - 2]

  return { name }
}

export type GetUiComponentNameFromPathReturn = ReturnType<
  typeof getUiComponentNameFromPath
>
