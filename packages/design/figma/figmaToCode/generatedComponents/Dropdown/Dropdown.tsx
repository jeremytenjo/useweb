import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Icon from './Icon/Icon'

export default function Dropdown() {
  return (
    <Wrapper>
      <LabelText />
      <Icon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dropdown'
      sx={{
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        paddingLeft: '16px',
        paddingRight: '16px',
        paddingTop: '8px',
        paddingBottom: '8px',
      }}
    >
      {children}
    </Box>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Pick an option'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'Fira Sans',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
