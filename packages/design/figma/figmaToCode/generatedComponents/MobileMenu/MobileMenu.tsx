import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Content from './Content/Content'
import UpgradeWRapper from './UpgradeWRapper/UpgradeWRapper'
import IconCloseRound from './IconCloseRound/IconCloseRound'

export default function MobileMenu() {
  return (
    <Wrapper>
      <Header />
      <Content />
      <UpgradeWRapper />
      <IconCloseRound />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='MobileMenu'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '360px',
        height: '650px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        gridGap: '30px',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}
