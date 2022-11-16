import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'
import figmaApiFetchApi from '../../utils/figma/figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'

export type GetProjectComponentsProps = {
  rawProjectComponent: any
  globalData: GlobalDataProps
}

// CANT use intil API returns component values https://forum.figma.com/t/component-not-found-when-swapping-identical-library/18388/10
export default async function getProjectComponents(props: GetProjectComponentsProps) {
  const successLogMessage = 'Generating project styles...'
  console.log(successLogMessage)
  const stylesArray = objectToArray(props.rawProjectComponent)

  await Promise.all(
    stylesArray.map(async (rs: any) => {
      const rawComponents: any = Object.values(rs)[0]
      if (rawComponents.remote) return

      console.log({ rawComponents })

      const url = `components/${rawComponents.key}`

      const componentData = await figmaApiFetchApi({
        url,
        personalAccessToken: props.globalData.userOptions.personalAccessToken,
      })

      console.log({ componentData })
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
