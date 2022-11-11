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
        display: 'grid',
        width: '321px',
        height: '42.59px',
        background:
          'linear-gradient(0deg, rgba(0, 56, 125, 1) 0%, rgba(0, 56, 125, 0) 100%)',
        borderRadius: '6.703742980957031px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        justifyContent: 'space-between',
        alignItems: 'start',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '40px',
        paddingBottom: '40px',
      }}
    >
      {children}
    </Box>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Plans & Pricing'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        textAlign: 'TOP',
        fontFamily: 'Fira Sans',
        lineHeight: '16.759357452392578px',
      }}
    />
  )
}
