import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Item() {
  return (
    <Wrapper>
      <CompanyText0 />
      <PrivacyPolicyText1 />
      <TermsText2 />
      <AboutText3 />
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

const CompanyText0 = () => {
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

const PrivacyPolicyText1 = () => {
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

const TermsText2 = () => {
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

const AboutText3 = () => {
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
