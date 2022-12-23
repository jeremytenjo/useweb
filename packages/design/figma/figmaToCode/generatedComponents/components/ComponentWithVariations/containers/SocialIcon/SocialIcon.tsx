import React from 'react'
import Box from '@useweb/ui/Box'

import YoutubeIconIcon from '../../../../icons/YoutubeIcon/YoutubeIcon'

export default function SocialIcon() {
  return (
    <Wrapper>
      <YoutubeIconIcon
        sx={{ width: '24px', height: '16.86px', color: 'rgba(255, 0, 0, 1)' }}
        viewBox='0 0 24 16.859619140625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SocialIcon'
      sx={{
        display: 'grid',
        width: '24px',
        height: '16.86px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
