import commandLineArgs from 'command-line-args'

export type CommandLineArgsProps = {
  config: string
  enquire: boolean
  figmaNodeId: string
  figmaFileId: string
  figmaPageName: string
  figmaUrl: string
  enquireFigmaUrl: boolean
  getFigmaNodeScreenshot: boolean
}

/**
 * Get script options eg --watch
 * {@link https://github.com/75lb/command-line-args#readme|Docs}
 */
export default function getCommandLineArgs(): CommandLineArgsProps {
  const optionDefinitions = [
    { name: 'config', alias: 'c', type: String },
    { name: 'enquire', alias: 'e', type: Boolean },
    { name: 'figmaNodeId', type: String },
    { name: 'figmaFileId', type: String },
    { name: 'figmaPageName', type: String },
    { name: 'figmaUrl', type: String },
    { name: 'enquireFigmaUrl', type: Boolean },
    { name: 'getFigmaNodeScreenshot', type: Boolean },
  ]
  const options = commandLineArgs(optionDefinitions)

  return options
}
