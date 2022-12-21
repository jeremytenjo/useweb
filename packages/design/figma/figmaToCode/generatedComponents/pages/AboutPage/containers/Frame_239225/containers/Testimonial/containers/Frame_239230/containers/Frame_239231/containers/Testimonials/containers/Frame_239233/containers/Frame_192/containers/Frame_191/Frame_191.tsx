import React from 'react'
import Box from '@useweb/ui/Box'

import ButtonMain from './containers/ButtonMain/ButtonMain'
import ButtonMain1 from './containers/ButtonMain/ButtonMain'

export default function Frame_191() {
  return (
    <Wrapper>
      <ButtonMain />
      <ButtonMain1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame_191'
      sx={{
        display: 'grid',
        width: '215.49px',
        height: '37.21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8.268750190734863px',
      }}
    >
      {children}
    </Box>
  )
}
