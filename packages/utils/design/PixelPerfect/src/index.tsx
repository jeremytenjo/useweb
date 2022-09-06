import React from 'react'
import Box from '@mui/material/Box'

export type PixelPerfectProps = { designImage: string }

export default function PixelPerfect(props: PixelPerfectProps) {
  return <Wrapper>asdf</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id='PixelPerfect' sx={{}}>
      {children}
    </Box>
  )
}
