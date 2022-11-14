import React from 'react'
import Box from '@useweb/ui/Box'

import IconIcon from './Icon/Icon'

export default function IconOutlineCheck() {
  return (
    <Wrapper>
      <IconIcon
        sx={{
          width: '11.67px',
          height: '8.33px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '2px',
        }}
        viewBox='0 0 11.666656494140625 8.33349609375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconOutlineCheck'
      sx={{
        display: 'grid',
        width: '20px',
        height: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
