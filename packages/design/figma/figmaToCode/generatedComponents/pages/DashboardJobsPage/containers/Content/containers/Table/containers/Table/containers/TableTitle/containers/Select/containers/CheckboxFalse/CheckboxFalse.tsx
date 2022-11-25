import React from 'react'
import Box from '@useweb/ui/Box'

import Rectangle3StrokeIcon from '../../../../../../../../../../../../../../icons/Rectangle3Stroke/Rectangle3Stroke'

export default function CheckboxFalse() {
  return (
    <Wrapper>
      <Rectangle3StrokeIcon
        sx={{ width: '13.5px', height: '13.5px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 13.5 13.5'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CheckboxFalse'
      sx={{
        display: 'grid',
        width: '24px',
        height: '24px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
