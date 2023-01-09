import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type ItemProps = any

export default function Item() {
  return (
    <Wrapper>
      <CompanyText />
      <PrivacyPolicyText />
      <TermsText />
      <AboutText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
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
    </UsewebBox>
  )
}

const CompanyText = () => {
  return (
    <UsewebText
      text={`Company`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 18,
        lineHeight: '27px',
        textAlign: 'left',
      }}
    />
  )
}

const PrivacyPolicyText = () => {
  return (
    <UsewebText
      text={`Privacy Policy`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const TermsText = () => {
  return (
    <UsewebText
      text={`Terms`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const AboutText = () => {
  return (
    <UsewebText
      text={`About`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
