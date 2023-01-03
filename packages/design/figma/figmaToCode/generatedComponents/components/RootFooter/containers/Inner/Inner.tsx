import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import NavLinks from './containers/NavLinks/NavLinks'
import Footer from './containers/Footer/Footer'

export default function Inner() {
  return (
    <Wrapper>
      <NavLinks />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Inner'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '401.39px',
        borderWidth: '1px',
        borderTop: '1px solid rgba(231, 231, 231, 1)',
        borderTopStyle: 'solid',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingTop: '24px',
        paddingBottom: '24px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
