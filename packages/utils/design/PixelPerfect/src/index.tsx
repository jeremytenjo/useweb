import React, { useState } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

import { useUrlReader } from '../../../../media/files/urlReader/src'
import useEventListener from '../../../browser/useEventListener/src'

export type PixelPerfectProps = {
  designImage: string
  sx?: BoxProps['sx']
  mediaQueryImages?: any
}

export default function PixelPerfect(props: PixelPerfectProps) {
  const [windowWith, setWindowWith] = useState(window.innerWidth)

  useEventListener('resize', () => {
    setWindowWith(window.innerWidth)
  })

  console.log(windowWith)
  console.log(props)

  const file = useUrlReader({
    url: props.designImage,
  })

  return (
    <Box
      sx={{
        opacity: '0.2',
        position: 'fixed',
        pointerEvents: 'none',
        userSelect: 'none',

        ...(props.sx || {}),
      }}
    >
      {file.result?.file && <img src={file.result.file} />}
    </Box>
  )
}
