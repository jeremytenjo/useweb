import React from 'react'
import Box from '@useweb/ui/Box'

import UnionIcon from '../../../../../../../../../../../../../../icons/Union/Union'

export default function CalendarBlank() {
  return (
    <Wrapper>
      <UnionIcon
        sx={{ width: '12px', height: '13px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 12 13'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CalendarBlank'
      sx={{
        display: 'grid',
        width: '16px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
