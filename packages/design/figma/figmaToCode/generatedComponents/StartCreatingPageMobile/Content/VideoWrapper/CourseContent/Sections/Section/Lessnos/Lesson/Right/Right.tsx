import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconCheckmark from './IconCheckmark/IconCheckmark'

export default function Right() {
  return (
    <Wrapper>
      <Text />
      <IconCheckmark />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Right'
      sx={{
        display: 'grid',
        width: '66.67px',
        height: '22px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16.8354434967041px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={'00:53'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 11.784810066223145,
        fontFamily: 'Poppins',
        lineHeight: '21.04430389404297px',
        textAlign: 'left',
      }}
    />
  )
}
