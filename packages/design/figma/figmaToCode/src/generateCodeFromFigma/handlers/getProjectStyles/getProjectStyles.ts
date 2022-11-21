import { type GlobalDataProps } from '../../../..'
import log from '../../../../../../../../devtools/utils/log.js'
// import figmaApiFetchApi from '../../utils/figma/figmaApi/figmaApiFetchApi/figmaApiFetchApi.js'

export type GetProjectStylesProps = { globalData: GlobalDataProps }

// CANT use intil API returns style values https://forum.figma.com/t/get-values-associated-with-styles-with-files-styles-api-call/1778/6
export default async function getProjectStyles(props: GetProjectStylesProps) {
  const successLogMessage = 'Generating project styles...'
  console.log(successLogMessage)

  await Promise.all(
    props.globalData.allFigmaNodes.map(async (n) => {
      console.log(n)
    }),
  )

  process.exit(0)
  log.success(successLogMessage)
}
