import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239221 from './Frame239221/Frame239221'
import SocialIcons from './SocialIcons/SocialIcons'

export default function Info() {
  return (
    <Wrapper>
      <Frame239221 />
      <SocialIcons />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '83px',
        height: '52.02px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8px',
      }}
    >
      {children}
    </Box>
  )
}
