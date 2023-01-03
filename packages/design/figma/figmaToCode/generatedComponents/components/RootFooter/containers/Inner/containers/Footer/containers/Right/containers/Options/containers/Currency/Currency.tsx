import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Currency() {
  return (
    <Wrapper>
      <UsdText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Currency'
      sx={{
        display: 'grid',
        width: '40px',
        height: '21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const UsdText = () => {
  return (
    <UsewebText
      text={`$ USD`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 700,
        fontSize: 13,
        fontFamily: 'Inter',
        lineHeight: '21px',
        textAlign: 'center',
      }}
    />
  )
}
