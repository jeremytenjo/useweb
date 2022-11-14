import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Content from './Content/Content'
import UpgradeWRapper from './UpgradeWRapper/UpgradeWRapper'

export default function Sidebar() {
  return (
    <Wrapper>
      <Header />
      <Content />
      <UpgradeWRapper />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Sidebar'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '1096px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        gridGap: '90px',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}
