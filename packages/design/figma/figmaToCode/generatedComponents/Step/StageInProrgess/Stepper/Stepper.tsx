import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239220 from './Frame239220/Frame239220'
import Text from './Text/Text'

export default function Stepper() {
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
      data-id='Stepper'
      sx={{
        display: 'grid',
        width: '85px',
        height: '55px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
