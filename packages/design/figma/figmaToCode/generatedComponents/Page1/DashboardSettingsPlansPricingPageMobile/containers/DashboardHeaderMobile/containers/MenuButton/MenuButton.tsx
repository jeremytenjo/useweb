import React from 'react'
import MuiButton from '@useweb/ui/Button'

export default function MenuButton() {
  return (
    <Wrapper>
      <HamburgerMenuIcon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='MenuButton'
      sx={{
        display: 'grid',
        width: '39.73px',
        height: '41.38px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 0)',
        borderColor: 'rgba(230, 230, 230, 1)',
        borderWidth: '0.9852216839790344px',
        borderRadius: '9.852216720581055px',
      }}
      name='menu button'
    >
      {children}
    </MuiButton>
  )
}
