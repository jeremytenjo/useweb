import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Body from './Body/Body'
import Footer from './Footer/Footer'

export default function ModalDialog() {
  return (
    <Wrapper>
      <Header />
      <Body />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ModalDialog'
      sx={{
        display: 'grid',
        width: '600px',
        height: '233px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '9px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
