import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import PriceTable from './PriceTable/PriceTable'

export default function Pricing() {
  return (
    <Wrapper>
      <ChooseYourPlanText />
      <PriceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Pricing'
      sx={{
        display: 'grid',
        width: '1519px',
        height: '975px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '59px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '160px',
        paddingRight: '160px',
        paddingTop: '72px',
        paddingBottom: '72px',
      }}
    >
      {children}
    </Box>
  )
}

const ChooseYourPlanText = () => {
  return (
    <UsewebText
      text={'Choose Your Plan!'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 50,
        fontFamily: 'Poppins',
        lineHeight: '64px',
        textAlign: 'center',
      }}
    />
  )
}
