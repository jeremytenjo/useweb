import React from 'react'
import Box from '@useweb/ui/Box'

import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'
import Footer from './Footer/Footer'
import Content from './Content/Content'

export default function LoginPage() {
  return (
    <Wrapper>
      <PublicHeaderSmall />
      <Footer />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LoginPage'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '1850px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
      }}
    >
      {children}
    </Box>
  )
}
