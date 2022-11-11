import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame177() {
  return (
    <Wrapper>
      <OurCustomerFeedbackText />
      <DonTTakeOurWordForItText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame177'
      sx={{
        display: 'grid',
        width: '644.93px',
        height: '96.27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.268750190734863px',
        justifyContent: 'center',
        alignContent: 'auto',
        alignItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const OurCustomerFeedbackText = () => {
  return (
    <UsewebText
      text={'Our Customer Feedback'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 38,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '53.74687576293945px',
      }}
    />
  )
}

const DonTTakeOurWordForItText = () => {
  return (
    <UsewebText
      text={'Dont take our word for it. Trust our customers'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 22.739063262939453,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '34.10859680175781px',
      }}
    />
  )
}
