import React from 'react'
import Box from '@useweb/ui/Box'

import Tab from './Tab/Tab'
import Tab1 from './Tab/Tab'
import Tab2 from './Tab/Tab'
import Tab3 from './Tab/Tab'

export default function TabsSettings() {
  return (
    <Wrapper>
      <Tab />
      <Tab1 />
      <Tab2 />
      <Tab3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabsSettings'
      sx={{
        display: 'grid',
        width: '1643px',
        height: '37px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '40px',
      }}
    >
      {children}
    </Box>
  )
}
