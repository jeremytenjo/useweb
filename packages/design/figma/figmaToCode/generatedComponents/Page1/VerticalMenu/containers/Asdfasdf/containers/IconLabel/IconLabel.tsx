import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function IconLabel() {
  return (
    <Wrapper>
      <MenuItemText0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconLabel'
      sx={{
        display: 'grid',
        width: '69px',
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

const MenuItemText0 = () => {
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
