import React from 'react'
import Box from '@useweb/ui/Box'

export default function End() {
  return <Wrapper>End</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='End'
      sx={{
        display: 'grid',
        width: '40px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '8px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '8px',
      }}
    >
      {children}
    </Box>
  )
}
