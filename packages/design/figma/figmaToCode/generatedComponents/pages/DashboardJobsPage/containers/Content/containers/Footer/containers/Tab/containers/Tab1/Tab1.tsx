import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Tab1() {
  return (
    <Wrapper>
      <TabText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tab1'
      sx={{
        display: 'grid',
        width: '36px',
        height: '18px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </Box>
  )
}

const TabText = () => {
  return (
    <UsewebText
      text={'About'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '18px',
        textAlign: 'left',
      }}
    />
  )
}
