import React from 'react'
import Box from '@useweb/ui/Box'

import IconRoblox from './IconRoblox/IconRoblox'
import IconInstagram from './IconInstagram/IconInstagram'
import IconTwitter from './IconTwitter/IconTwitter'

export default function SocialIcons() {
  return (
    <Wrapper>
      <IconRoblox />
      <IconInstagram />
      <IconTwitter />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SocialIcons'
      sx={{
        display: 'grid',
        width: '127.94px',
        height: '29.31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
