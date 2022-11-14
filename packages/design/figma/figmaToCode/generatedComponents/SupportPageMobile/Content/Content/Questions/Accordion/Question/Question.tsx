import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Question() {
  return (
    <Wrapper>
      <DoYouOfferDiscountsFText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Question'
      sx={{
        display: 'grid',
        width: '138.18px',
        height: '14.87px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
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
