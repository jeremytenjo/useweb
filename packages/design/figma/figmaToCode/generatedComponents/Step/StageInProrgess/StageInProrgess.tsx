import React from 'react'
import Box from '@useweb/ui/Box'

import Stepper from './Stepper/Stepper'

export default function StageInProrgess() {
  return (
    <Wrapper>
      <Stepper />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StageInProrgess'
      sx={{ backgroundColor: 'rgba(0, 0, 0, 0)', gridAutoFlow: 'row', gridGap: '10px' }}
    >
      {children}
    </Box>
  )
}
