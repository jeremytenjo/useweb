import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function IconLabel() {
  return (
    <Wrapper>
      <MenuItemText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='IconLabel' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const MenuItemText = () => {
  return <UsewebText text={`Menu item`} sx={{}} />
}
