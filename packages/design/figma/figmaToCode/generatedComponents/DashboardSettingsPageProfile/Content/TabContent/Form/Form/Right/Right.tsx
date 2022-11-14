import React from 'react'
import Box from '@useweb/ui/Box'

import ButtonSecondary from './ButtonSecondary/ButtonSecondary'
import Inputs from './Inputs/Inputs'

export default function Right() {
  return (
    <Wrapper>
      <ButtonSecondary />
      <Inputs />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Right'
      sx={{
        display: 'grid',
        width: '238px',
        height: '84px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '35px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
