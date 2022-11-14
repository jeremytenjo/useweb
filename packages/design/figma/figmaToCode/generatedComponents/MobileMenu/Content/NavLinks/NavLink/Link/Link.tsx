import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconLogout from './IconLogout/IconLogout'

export default function Link() {
  return (
    <Wrapper>
      <IconLogout />
      <LogOutText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Link'
      sx={{
        display: 'grid',
        width: '92px',
        height: '21px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const LogOutText = () => {
  return (
    <UsewebText
      text={'Log out'}
      sx={{
        color: 'rgba(245, 245, 245, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
