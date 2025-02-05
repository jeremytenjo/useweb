import type { Source } from 'react-reconciler'

import type { PathModifier } from './types'

interface ExtendedSource extends Source {
  columnNumber?: number
}

export function getPathToSource(
  source: ExtendedSource,
  pathModifier?: PathModifier,
): string {
  const { columnNumber = 1, fileName, lineNumber = 1 } = source

  let path = `${fileName}:${lineNumber}:${columnNumber}`
  if (pathModifier) {
    path = pathModifier(path)
  }

  return path
}
