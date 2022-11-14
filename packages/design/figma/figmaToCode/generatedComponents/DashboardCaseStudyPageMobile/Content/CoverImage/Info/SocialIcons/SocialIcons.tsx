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
        width: '83px',
        height: '19.02px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'column',
        gridGap: '12.97494125366211px',
      }}
    >
      {children}
    </Box>
  )
}
