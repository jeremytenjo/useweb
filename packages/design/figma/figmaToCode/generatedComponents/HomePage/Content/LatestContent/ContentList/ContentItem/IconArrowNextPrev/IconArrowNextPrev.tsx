import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconArrowNextPrev() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '10.46px', height: '16.73px' }}
        viewBox='0 0 10.45947265625 16.7349853515625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconArrowNextPrev'
      sx={{
        display: 'grid',
        width: '48.11px',
        height: '48.11px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '46.493988037109375px',
      }}
    >
      {children}
    </Box>
  )
}
