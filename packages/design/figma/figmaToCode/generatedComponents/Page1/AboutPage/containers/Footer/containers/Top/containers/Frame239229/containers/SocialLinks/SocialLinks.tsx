import React from 'react'
import Box from '@useweb/ui/Box'

export default function SocialLinks() {
  return (
    <Wrapper>
      <FacebookIcon />
      <TwitterIcon />
      <InstagramIcon />
      <DiscordIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SocialLinks'
      sx={{
        display: 'grid',
        width: '141px',
        height: '30.86px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '11px',
      }}
    >
      {children}
    </Box>
  )
}
