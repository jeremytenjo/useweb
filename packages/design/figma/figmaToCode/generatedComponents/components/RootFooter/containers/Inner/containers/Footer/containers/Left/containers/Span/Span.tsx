import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Span() {
  return (
    <Wrapper>
      <SocialSeedLtd_2022Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Span'
      sx={{
        display: 'grid',
        width: '163px',
        height: '27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingTop: '3px',
        paddingBottom: '3px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const SocialSeedLtd_2022Text = () => {
  return (
    <UsewebText
      text={`Social Seed Ltd. 2022`}
      sx={{
        color: 'rgba(181, 182, 186, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
