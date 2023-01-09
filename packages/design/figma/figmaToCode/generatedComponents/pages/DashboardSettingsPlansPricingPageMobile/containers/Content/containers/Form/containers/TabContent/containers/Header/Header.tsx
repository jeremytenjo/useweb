import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type HeaderProps = any

export default function Header() {
  return (
    <Wrapper>
      <SimplePricingNoHiddeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Header'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '55px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.619081497192383px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const SimplePricingNoHiddeText = () => {
  return (
    <UsewebText
      text={`Simple Pricing. No Hidden Fees. Great courses for your success.`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: '21.547704696655273px',
        textAlign: 'left',
      }}
    />
  )
}
