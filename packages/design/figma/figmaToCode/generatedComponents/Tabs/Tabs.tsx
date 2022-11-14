import React from 'react'
import Box from '@useweb/ui/Box'

import Tab from './Tab/Tab'

export default function Tabs() {
  return (
    <Wrapper>
      <Tab />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tabs'
      sx={{
        display: 'grid',
        width: '534px',
        height: '233px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        gridGap: '48px',
        paddingLeft: '216px',
        paddingRight: '216px',
        paddingTop: '98px',
        paddingBottom: '98px',
      }}
    >
      {children}
    </Box>
  )
}
