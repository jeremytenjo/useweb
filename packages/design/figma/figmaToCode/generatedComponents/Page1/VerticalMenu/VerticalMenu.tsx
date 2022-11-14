import React from 'react'
import Box from '@useweb/ui/Box'

import MenuVertical from './containers/MenuVertical/MenuVertical'
import MenuVertical1 from './containers/MenuVertical/MenuVertical'
import MenuVertical2 from './containers/MenuVertical/MenuVertical'
import MenuVertical3 from './containers/MenuVertical/MenuVertical'
import MenuVertical4 from './containers/MenuVertical/MenuVertical'
import MenuVertical5 from './containers/MenuVertical/MenuVertical'
import MenuVertical6 from './containers/MenuVertical/MenuVertical'
import MenuVertical7 from './containers/MenuVertical/MenuVertical'
import MenuVertical8 from './containers/MenuVertical/MenuVertical'

export default function VerticalMenu() {
  return (
    <Wrapper>
      <MenuVertical />
      <MenuVertical1 />
      <MenuVertical2 />
      <MenuVertical3 />
      <MenuVertical4 />
      <MenuVertical5 />
      <MenuVertical6 />
      <MenuVertical7 />
      <MenuVertical8 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VerticalMenu'
      sx={{
        display: 'grid',
        width: '260px',
        height: '306px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
