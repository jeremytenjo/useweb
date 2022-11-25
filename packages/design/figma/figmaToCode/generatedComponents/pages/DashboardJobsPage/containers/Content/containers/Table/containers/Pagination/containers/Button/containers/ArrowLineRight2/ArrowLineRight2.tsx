import React from 'react'
import Box from '@useweb/ui/Box'

import Vector1StrokeIcon from '../../../../../../../../../../../../icons/Vector1Stroke/Vector1Stroke'

export default function ArrowLineRight2() {
  return (
    <Wrapper>
      <Vector1StrokeIcon
        sx={{ width: '4.38px', height: '7.5px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 4.375 7.5'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ArrowLineRight2'
      sx={{
        display: 'grid',
        width: '100%',
        height: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
