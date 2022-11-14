import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Steps from './Steps/Steps'
import ContinueWithGoogle from './ContinueWithGoogle/ContinueWithGoogle'
import Terms from './Terms/Terms'
import IconCloseRound from './IconCloseRound/IconCloseRound'

export default function PurchasePlanModalLogin() {
  return (
    <Wrapper>
      <YouArePurchasingTheMText />
      <Steps />
      <ContinueWithGoogle />
      <Terms />
      <IconCloseRound />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PurchasePlanModalLogin'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '423px',
        height: '512px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '80px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '40px',
        paddingRight: '40px',
        paddingTop: '70px',
        paddingBottom: '24px',
      }}
    >
      {children}
    </Box>
  )
}

const YouArePurchasingTheMText = () => {
  return (
    <UsewebText
      text={'You are purchasing the monthly PRO plan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 21,
        fontFamily: 'Roboto',
        lineHeight: '31.5px',
        textAlign: 'center',
      }}
    />
  )
}
