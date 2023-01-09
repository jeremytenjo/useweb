import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type IconLabelProps = any

export default function IconLabel() {
  return (
    <Wrapper>
      <MenuItemText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='IconLabel'
      sx={{
        display: 'grid',
        width: '64px',
        height: '14px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '5px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const MenuItemText = () => {
  return (
    <UsewebText
      text={`Menu item`}
      sx={{
        color: 'rgba(100, 100, 100, 1)',
        fontWeight: 100,
        fontSize: 14,
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
