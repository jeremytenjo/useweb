import React from 'react'
import MuiButton from '@useweb/ui/Button'

import VectorIcon from './Vector/Vector'

export default function ToggleButton() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '10.39px', height: '10.39px', color: 'rgba(24, 45, 153, 1)' }}
        viewBox='0 0 10.389404296875 10.389404296875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='ToggleButton'
      sx={{
        display: 'grid',
        width: '40px',
        height: '40px',
        color: 'rgba(229, 240, 253, 1)',
        backgroundColor: 'rgba(229, 240, 253, 1)',
        borderRadius: '44px',
      }}
      name='toggle button'
    >
      {children}
    </MuiButton>
  )
}
