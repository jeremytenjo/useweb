import React from 'react'
import Box from '@useweb/ui/Box'

import OtherCenterHello from './containers/OtherCenterHello/OtherCenterHello'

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
        width: '89px',
        height: '111px',
        color: 'rgba(247, 250, 252, 1)',
        backgroundColor: 'rgba(247, 250, 252, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '27px',
        paddingRight: '27px',
      }}
    >
      {children}
    </Box>
  )
}
