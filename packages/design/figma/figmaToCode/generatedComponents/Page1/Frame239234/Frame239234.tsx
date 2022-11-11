import React from 'react'
import Box from '@useweb/ui/Box'

export default function Frame239234() {
  return (
    <Wrapper>
      <Rectangle731 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239234'
      sx={{
        display: 'grid',
        width: '29px',
        height: '33px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle731 = () => {
  return (
    <Box
      data-id='Rectangle731'
      sx={{
        width: '9px',
        height: '13px',
        color: 'rgba(217, 217, 217, 1)',
        backgroundColor: 'rgba(217, 217, 217, 1)',
      }}
    >
      Rectangle731
    </Box>
  )
}
