import React from 'react'
import Box from '@useweb/ui/Box'

import IconOutlineCheck from './IconOutlineCheck/IconOutlineCheck'

export default function Circle() {
  return (
    <Wrapper>
      <IconOutlineCheck />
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
        color: 'rgba(0, 173, 90, 1)',
        backgroundColor: 'rgba(0, 173, 90, 1)',
        borderRadius: '19px',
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
