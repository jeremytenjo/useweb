import React from 'react'
import Box from '@useweb/ui/Box'

import Group1 from './Group1/Group1'

export default function Circle() {
  return (
    <Wrapper>
      <Group1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Circle'
      sx={{
        display: 'grid',
        width: '32px',
        height: '32px',
        borderRadius: '19px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}
