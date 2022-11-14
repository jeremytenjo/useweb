import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239223 from './Frame239223/Frame239223'

export default function Content() {
  return (
    <Wrapper>
      <Frame239223 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '320px',
        height: '70px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '45px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '1px',
        paddingRight: '1px',
      }}
    >
      {children}
    </Box>
  )
}
