import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Item() {
  return (
    <Wrapper>
      <Base />
      <CompanyText />
      <PrivacyPolicyText />
      <TermsText />
      <AboutText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Item'
      sx={{
        display: 'grid',
        width: '166px',
        height: '262px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Base = () => {
  return (
    <Box
      data-id='Base'
      sx={{
        width: '165px',
        height: '262px',
        color: 'rgba(216, 216, 216, 1)',
        backgroundColor: 'rgba(216, 216, 216, 1)',
        borderColor: 'rgba(151, 151, 151, 1)',
        borderWidth: '0px',
      }}
    >
      Base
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
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '27px',
        textAlign: 'left',
      }}
    />
  )
}

const PrivacyPolicyText = () => {
  return (
    <UsewebText
      text={'Privacy Policy'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const TermsText = () => {
  return (
    <UsewebText
      text={'Terms'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const AboutText = () => {
  return (
    <UsewebText
      text={'About'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
