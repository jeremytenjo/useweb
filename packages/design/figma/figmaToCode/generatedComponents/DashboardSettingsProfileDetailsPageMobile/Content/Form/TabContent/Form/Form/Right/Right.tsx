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
        width: '221.57px',
        height: '72.4px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30.166784286499023px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
