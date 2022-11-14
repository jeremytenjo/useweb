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
        width: '851px',
        height: '80px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '22px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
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
        fontSize: 17,
        fontFamily: 'Poppins',
        lineHeight: '25.5px',
        textAlign: 'left',
      }}
    />
  )
}
