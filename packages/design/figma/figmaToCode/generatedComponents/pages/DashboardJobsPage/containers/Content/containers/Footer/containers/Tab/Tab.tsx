import React from 'react'
import Box from '@useweb/ui/Box'

import Tab1 from './containers/Tab1/Tab1'
import Tab2 from './containers/Tab2/Tab2'
import Tab3 from './containers/Tab3/Tab3'

export default function Tab() {
  return (
    <Wrapper>
      <Tab1 />
      <Tab2 />
      <Tab3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tab'
      sx={{
        display: 'grid',
        width: '177px',
        height: '18px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16px',
      }}
    >
      {children}
    </Box>
  )
}
