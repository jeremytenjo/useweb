import React from 'react'
import Box from '@mui/material/Box'

import { useUrlReader } from '../../../../media/files/urlReader/src'

export type PixelPerfectProps = { designImage: string }

export default function PixelPerfect(props: PixelPerfectProps) {
  const file = useUrlReader({
    url: props.designImage,
  })

  return (
    <>
      <Wrapper>{file.result?.file && <img src={file.result.file} />}</Wrapper>
    </>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id='PixelPerfect' sx={{}}>
      {children}
    </Box>
  )
}
