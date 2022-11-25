import React from 'react'
import Box from '@useweb/ui/Box'

import Dashboards from './containers/Dashboards/Dashboards'

export default function Dashboard() {
  return (
    <Wrapper>
      <Dashboards />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dashboard'
      sx={{
        display: 'grid',
        width: '180px',
        height: '56px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '28px',
      }}
    >
      {children}
    </Box>
  )
}
