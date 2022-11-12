import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Dropdown() {
  return (
    <Wrapper>
      <LabelText />
      <VectorIcon
        sx={{ width: '100%', height: '5.03px' }}
        viewBox='0 0 10.05560302734375 5.02783203125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dropdown'
      sx={{
        display: 'grid',
        width: '100%',
        height: '42.59px',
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
        width: '100%',
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        textAlign: 'left',
        fontFamily: 'Fira Sans',
        lineHeight: '16.759357452392578px',
      }}
    />
  )
}
