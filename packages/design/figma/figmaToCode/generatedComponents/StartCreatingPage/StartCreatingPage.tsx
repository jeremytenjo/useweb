import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import Footer from './Footer/Footer'

export default function StartCreatingPage() {
  return (
    <Wrapper>
      <Content />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StartCreatingPage'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '3457.72px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        gridGap: '260px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingBottom: '60px',
      }}
    >
      {children}
    </Box>
  )
}
