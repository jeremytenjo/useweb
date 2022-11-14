import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239220 from './Frame239220/Frame239220'
import Text from './Text/Text'

export default function StageDone() {
  return (
    <Wrapper>
      <Frame239220 />
      <Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StageDone'
      sx={{ backgroundColor: 'rgba(0, 0, 0, 0)', gridAutoFlow: 'row', gridGap: '10px' }}
    >
      {children}
    </Box>
  )
}
