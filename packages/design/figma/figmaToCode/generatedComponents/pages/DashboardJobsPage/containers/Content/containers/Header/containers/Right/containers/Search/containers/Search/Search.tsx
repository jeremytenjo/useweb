import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../icons/Vector/Vector'

export default function Search() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '13.02px', height: '13.02px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 13.024169921875 13.02490234375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Search'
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
