import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_239228 from './containers/Frame_239228/Frame_239228'
import Frame_239194 from './containers/Frame_239194/Frame_239194'
import SocialLinks from './containers/SocialLinks/SocialLinks'

export type Frame_239229Props = any

export default function Frame_239229() {
  return (
    <Wrapper>
      <Frame_239228 />
      <Frame_239194 />
      <SocialLinks />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239229'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '224px',
        height: '244.86px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '37px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
