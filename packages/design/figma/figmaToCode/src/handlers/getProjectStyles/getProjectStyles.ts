import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'
import figmaApiFetchApi from '../../utils/figma/figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'

export type GetProjectStylesProps = { rawProjectStyles: any; globalData: GlobalDataProps }

// CANT use intil API returns style values https://forum.figma.com/t/get-values-associated-with-styles-with-files-styles-api-call/1778/6
export default async function getProjectStyles(props: GetProjectStylesProps) {
  const successLogMessage = 'Generating project styles...'
  console.log(successLogMessage)
  const stylesArray = objectToArray(props.rawProjectStyles)

  await Promise.all(
    stylesArray.map(async (rs: any) => {
      const rawStyle: any = Object.values(rs)[0]
      if (rawStyle.remote) return

      const url = `styles/${rawStyle.key}`

      const styleData = await figmaApiFetchApi({
        url,
        personalAccessToken: props.globalData.userOptions.personalAccessToken,
      })

      console.log({ styleData })
      process.exit(0)
    }),
  )

  const data = 'hi'

  process.exit(0)
  log.success(successLogMessage)

  return data
}

function objectToArray(object) {
  const array: object[] = []
  for (const [key, value] of Object.entries(object)) {
    const obj = {}
    obj[key] = value
    array.push(obj)
  }

  return array
}
