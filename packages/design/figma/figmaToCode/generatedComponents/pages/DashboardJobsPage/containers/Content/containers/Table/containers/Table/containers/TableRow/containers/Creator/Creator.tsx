import React from 'react'
import Box from '@useweb/ui/Box'

import AvatarName from './containers/AvatarName/AvatarName'

export default function Creator() {
  return (
    <Wrapper>
      <AvatarName />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Creator'
      sx={{
        display: 'grid',
        width: '220px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '12px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}
