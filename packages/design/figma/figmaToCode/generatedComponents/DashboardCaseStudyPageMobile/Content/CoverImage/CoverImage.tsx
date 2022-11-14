import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239222 from './Frame239222/Frame239222'
import Info from './Info/Info'

export default function CoverImage() {
  return (
    <Wrapper>
      <Frame239222 />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CoverImage'
      sx={{
        display: 'grid',
        width: '100%',
        height: '137.02px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '5px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
