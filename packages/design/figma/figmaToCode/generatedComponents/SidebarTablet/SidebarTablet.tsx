import React from 'react'
import Box from '@useweb/ui/Box'

import Top from './Top/Top'
import UpgradeWRapper from './UpgradeWRapper/UpgradeWRapper'

export default function SidebarTablet() {
  return (
    <Wrapper>
      <Top />
      <UpgradeWRapper />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SidebarTablet'
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        justifyContent: 'space-between',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}
