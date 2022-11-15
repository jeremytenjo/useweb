import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearGift from './containers/VuesaxLinearGift/VuesaxLinearGift'

export default function IconLabel() {
  return (
    <Wrapper>
      <VuesaxLinearGift />
      <MenuItemText1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconLabel'
      sx={{
        display: 'grid',
        width: '86px',
        height: '14px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '5px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const MenuItemText1 = () => {
  return (
    <UsewebText
      text={'Menu item'}
      sx={{
        color: 'rgba(100, 100, 100, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gotham',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
