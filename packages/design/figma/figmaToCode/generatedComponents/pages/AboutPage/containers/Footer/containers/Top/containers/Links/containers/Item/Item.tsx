import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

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
    <UsewebBox data-id='Item' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const CompanyText = () => {
  return <UsewebText text={`Company`} sx={{}} />
}

const PrivacyPolicyText = () => {
  return <UsewebText text={`Privacy Policy`} sx={{}} />
}

const TermsText = () => {
  return <UsewebText text={`Terms`} sx={{}} />
}

const AboutText = () => {
  return <UsewebText text={`About`} sx={{}} />
}
