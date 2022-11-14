import React from 'react'
import MuiButton from '@useweb/ui/Button'

export default function Button() {
  return (
    <Wrapper>
      <Background />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '174.67px',
        height: '48px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
      name='button'
    >
      {children}
    </MuiButton>
  )
}
