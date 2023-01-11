import React from 'react'
import Box from '@useweb/ui/Box'

import LabelFfffff from './containers/LabelFfffff/LabelFfffff'

export type Blue1Props = any

export default function Blue1() {
  return (
    <Wrapper>
      <LabelFfffff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1'
      sx={{
        display: 'grid',
        width: '300px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
