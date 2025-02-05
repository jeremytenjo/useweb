import type { Fiber, Source } from 'react-reconciler'

interface ExtendedSource extends Source {
  columnNumber?: number
}

export function getSourceForInstance(
  instance: Fiber | null | undefined,
): ExtendedSource | undefined {
  if (!instance._debugSource) {
    return
  }

  const { columnNumber = 1, fileName, lineNumber = 1 } = instance._debugSource as any

  return { columnNumber, fileName, lineNumber }
}
