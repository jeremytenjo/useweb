import React from 'react'
import Box from '@useweb/ui/Box'

import UnionIcon from '../../../../../../../../../../../../../../icons/Union/Union'

export default function DotsThreeOutlineVertical2() {
  return (
    <Wrapper>
      <UnionIcon
        sx={{ width: '12.5px', height: '2.5px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 12.5 2.5'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='DotsThreeOutlineVertical2'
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
