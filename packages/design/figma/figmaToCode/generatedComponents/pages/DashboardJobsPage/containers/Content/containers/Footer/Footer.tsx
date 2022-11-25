import React from 'react'
import Box from '@useweb/ui/Box'

import Copyright from './containers/Copyright/Copyright'
import Tab from './containers/Tab/Tab'

export default function Footer() {
  return (
    <Wrapper>
      <Copyright />
      <Tab />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Footer'
      sx={{
        display: 'grid',
        width: '1708px',
        height: '72px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
      }}
    >
      {children}
    </Box>
  )
}
