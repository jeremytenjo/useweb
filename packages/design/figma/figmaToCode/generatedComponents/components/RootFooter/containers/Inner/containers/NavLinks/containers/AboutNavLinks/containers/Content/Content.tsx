import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Content() {
  return (
    <Wrapper>
      <GraphicsDesignText />
      <DigitalMarketingText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Content'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '129px',
        height: '64px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '16px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const GraphicsDesignText = () => {
  return (
    <UsewebText
      text={`Privacy Policy`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const DigitalMarketingText = () => {
  return (
    <UsewebText
      text={`Terms of Service`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
