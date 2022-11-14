import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239222 from './Frame239222/Frame239222'
import SocialIcons from './SocialIcons/SocialIcons'

export default function CoverImage() {
  return (
    <Wrapper>
      <Frame239222 />
      <SocialIcons />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CoverImage'
      sx={{
        display: 'grid',
        width: '161.97px',
        height: '344.54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
