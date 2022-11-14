import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Links from './Links/Links'

export default function Item() {
  return (
    <Wrapper>
      <CompanyText />
      <Links />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Item'
      sx={{
        display: 'grid',
        width: '103px',
        height: '143px',
        color: 'rgba(216, 216, 216, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        borderColor: 'rgba(151, 151, 151, 1)',
        borderWidth: '0px',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const CompanyText = () => {
  return (
    <UsewebText
      text={'Company'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
