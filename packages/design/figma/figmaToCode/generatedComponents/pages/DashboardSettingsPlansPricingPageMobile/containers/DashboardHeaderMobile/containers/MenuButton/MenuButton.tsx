import React from 'react'
import MuiButton from '@useweb/ui/Button'

import HamburgerMenuIcon from '../../../../../../icons/HamburgerMenu/HamburgerMenu'

export default function MenuButton() {
  return (
    <Wrapper>
      <HamburgerMenuIcon
        sx={{ width: '29.59px', height: '19.5px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 29.586341857910156 19.5'
      />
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
        borderWidth: '0.9852216839790344px',
        borderStyle: 'solid',
        borderTop: 'undefinedpx solid rgba(230, 230, 230, 1)',
        borderRight: 'undefinedpx solid rgba(230, 230, 230, 1)',
        borderBottom: 'undefinedpx solid rgba(230, 230, 230, 1)',
        borderLeft: 'undefinedpx solid rgba(230, 230, 230, 1)',
        borderRadius: '9.852216720581055px',
      }}
      name='menu button'
    >
      {children}
    </MuiButton>
  )
}
