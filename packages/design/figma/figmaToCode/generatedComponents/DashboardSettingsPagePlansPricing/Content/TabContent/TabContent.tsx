import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Header from './Header/Header'
import PriceTable from './PriceTable/PriceTable'

export default function TabContent() {
  return (
    <Wrapper>
      <Header />
      <YouAreCurrentlyOnTheText />
      <PriceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '914px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingBottom: '0px',
        paddingTop: '0px',
      }}
    >
      {children}
    </Box>
  )
}

const YouAreCurrentlyOnTheText = () => {
  return (
    <UsewebText
      text={'You are currently on the Individual plan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
