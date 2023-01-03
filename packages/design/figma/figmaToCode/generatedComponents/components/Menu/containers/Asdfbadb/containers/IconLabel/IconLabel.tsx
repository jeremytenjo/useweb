import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearGift from './containers/VuesaxLinearGift/VuesaxLinearGift'

export default function IconLabel() {
  return (
    <Wrapper>
      <VuesaxLinearGift />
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
