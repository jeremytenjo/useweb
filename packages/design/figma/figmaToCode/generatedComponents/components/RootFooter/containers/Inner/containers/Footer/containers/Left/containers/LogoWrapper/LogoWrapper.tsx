import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import FullLogoLink from './containers/FullLogoLink/FullLogoLink'

export default function LogoWrapper() {
  return (
    <Wrapper>
      <FullLogoLink />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='LogoWrapper'
      sx={{
        display: 'grid',
        width: '120.12px',
        height: '23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '21px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
