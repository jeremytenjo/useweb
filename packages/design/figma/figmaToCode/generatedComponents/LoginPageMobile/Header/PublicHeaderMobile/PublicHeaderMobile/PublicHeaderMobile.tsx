import React from 'react'
import Box from '@useweb/ui/Box'

import Logo from './Logo/Logo'
import MenuButton from './MenuButton/MenuButton'
import BrickBackground from './BrickBackground/BrickBackground'

export default function PublicHeaderMobile() {
  return (
    <Wrapper>
      <Logo />
      <MenuButton />
      <BrickBackground />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicHeaderMobile'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '360px',
        height: '71.38px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
