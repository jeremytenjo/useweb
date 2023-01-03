import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import SocialLinks from './containers/SocialLinks/SocialLinks'
import Options from './containers/Options/Options'

export default function Right() {
  return (
    <Wrapper>
      <SocialLinks />
      <Options />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Right'
      sx={{
        display: 'grid',
        width: '170.22px',
        height: '37px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
