import React from 'react'
import Box from '@useweb/ui/Box'

import OtherCenterHello from './OtherCenterHello/OtherCenterHello'

export default function Other() {
  return (
    <Wrapper>
      <OtherCenterHello />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Other'
      sx={{
        display: 'grid',
        width: '100%',
        height: '111px',
        color: 'rgba(247, 250, 252, 1)',
        borderRadius: '10px',
        backgroundColor: 'rgba(247, 250, 252, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '27px',
        paddingRight: '27px',
      }}
    >
      {children}
    </Box>
  )
}
