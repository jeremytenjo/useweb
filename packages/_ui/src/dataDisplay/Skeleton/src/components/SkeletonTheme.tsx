import type { PropsWithChildren, ReactElement } from 'react'

import type { SkeletonStyleProps } from './SkeletonStyleProps'
import { SkeletonThemeContext } from './SkeletonThemeContext'

export type SkeletonThemeProps = PropsWithChildren<SkeletonStyleProps>

export function SkeletonTheme({
  children,
  ...styleOptions
}: SkeletonThemeProps): ReactElement {
  return (
    <SkeletonThemeContext.Provider value={styleOptions}>
      {children}
    </SkeletonThemeContext.Provider>
  )
}
