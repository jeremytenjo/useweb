import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239228 from './containers/Frame239228/Frame239228'
import Frame239194 from './containers/Frame239194/Frame239194'
import SocialLinks from './containers/SocialLinks/SocialLinks'

export default function Frame239229() {
  return (
    <Wrapper>
      <Frame239228 />
      <Frame239194 />
      <SocialLinks />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239229'
      sx={{
        display: 'grid',
        width: '224px',
        height: '244.86px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '37px',
      }}
    >
      {children}
    </Box>
  )
}
