import React from 'react'
import Box from '@useweb/ui/Box'

import StageDone from './StageDone/StageDone'
import StageInProrgess from './StageInProrgess/StageInProrgess'
import StageEnd from './StageEnd/StageEnd'
import StageEndActive from './StageEndActive/StageEndActive'

export default function Step() {
  return (
    <Wrapper>
      <StageDone />
      <StageInProrgess />
      <StageEnd />
      <StageEndActive />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Step'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '21px',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}
