import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import ToggleButton from './ToggleButton/ToggleButton'

export default function Accordion() {
  return (
    <Wrapper>
      <ToggleButton />
      <DoYouOfferDiscountsFText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Accordion'
      sx={{
        display: 'grid',
        width: '317px',
        height: '56.87px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        gridGap: '8.1788330078125px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '7.435303211212158px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '7.435303211212158px',
      }}
    >
      {children}
    </Box>
  )
}

const DoYouOfferDiscountsFText = () => {
  return (
    <UsewebText
      text={'Do you offer discounts for students?'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
