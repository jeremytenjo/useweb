import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Content from './Content/Content'
import IconCloseRound from './IconCloseRound/IconCloseRound'

export default function PurchasePlanModalAlreadyInProPlan() {
  return (
    <Wrapper>
      <YouAreUpgradingToTheText />
      <Content />
      <IconCloseRound />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PurchasePlanModalAlreadyInProPlan'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '423px',
        height: '251px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '40px',
        paddingRight: '40px',
        paddingTop: '70px',
        paddingBottom: '29px',
      }}
    >
      {children}
    </Box>
  )
}

const YouAreUpgradingToTheText = () => {
  return (
    <UsewebText
      text={'You are upgrading to the  monthly Family plan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 21,
        fontFamily: 'Poppins',
        lineHeight: '31.5px',
        textAlign: 'center',
      }}
    />
  )
}
