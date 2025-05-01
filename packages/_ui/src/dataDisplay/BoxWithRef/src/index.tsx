import React from 'react'
import MuiBox, { type BoxProps as MuiBoxProps } from '@mui/material/Box'

export type BoxWithRefProps = MuiBoxProps & {
  href?: string
  required?: boolean
  type?: HTMLInputElement['type']
}

const BoxWithRef = React.forwardRef<HTMLDivElement, BoxWithRefProps>((props, ref) => {
  return <MuiBox {...props} ref={ref} />
})

export default BoxWithRef
