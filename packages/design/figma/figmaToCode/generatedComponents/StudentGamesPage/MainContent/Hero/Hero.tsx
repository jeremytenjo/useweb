import React from 'react'
import Box from '@useweb/ui/Box'

import Hero0 from './Hero/Hero'
import Content from './Content/Content'
import FluentEmojiRocket from './FluentEmojiRocket/FluentEmojiRocket'
import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'

export default function Hero() {
  return (
    <Wrapper>
      <Hero0 />
      <Content />
      <FluentEmojiRocket />
      <PublicHeaderSmall />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Hero'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '475px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
