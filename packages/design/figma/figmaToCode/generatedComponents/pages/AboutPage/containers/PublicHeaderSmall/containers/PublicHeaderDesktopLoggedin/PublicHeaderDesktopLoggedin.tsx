import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Inner from './containers/Inner/Inner'

export type PublicHeaderDesktopLoggedinProps = any

export default function PublicHeaderDesktopLoggedin() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='PublicHeaderDesktopLoggedin'
      sx={{
        display: 'grid',
        width: '1918.67px',
        height: '81.58px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
