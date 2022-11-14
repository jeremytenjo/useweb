import React from 'react'
import Box from '@useweb/ui/Box'

import FacebookIcon from './Facebook/Facebook'
import TwitterIcon from './Twitter/Twitter'
import InstagramIcon from './Instagram/Instagram'
import DiscordIcon from './Discord/Discord'

export default function SocialLinks() {
  return (
    <Wrapper>
      <FacebookIcon
        sx={{ width: '20.68px', height: '20.68px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 20.680908203125 20.6806640625'
      />
      <TwitterIcon
        sx={{ width: '20.68px', height: '20.68px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 20.680908203125 20.6806640625'
      />
      <InstagramIcon
        sx={{ width: '20.68px', height: '20.68px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 20.680908203125 20.6806640625'
      />
      <DiscordIcon
        sx={{ width: '20.68px', height: '23.63px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 20.680908203125 23.634765625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SocialLinks'
      sx={{
        display: 'grid',
        width: '142.72px',
        height: '23.63px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
