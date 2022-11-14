import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Content from './Content/Content'
import Footer from './Footer/Footer'

export default function TermsPageMobile() {
  return (
    <Wrapper>
      <Header />
      <Content />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TermsPageMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '4536.38px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
