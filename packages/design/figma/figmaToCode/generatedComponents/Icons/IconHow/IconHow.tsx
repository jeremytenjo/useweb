import React from 'react'
import Box from '@useweb/ui/Box'

import IconHowIcon from './IconHow/IconHow'

export default function IconHow() {
  return (
    <Wrapper>
      <IconHowIcon
        sx={{ width: '24.21px', height: '23px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 24.21044921875 23'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconHow'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
