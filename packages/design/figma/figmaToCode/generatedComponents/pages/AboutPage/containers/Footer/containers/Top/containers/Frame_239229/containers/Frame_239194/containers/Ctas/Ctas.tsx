import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebButton from '@useweb/ui/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <DocsText />
      <UsewebButton name='Button'>Start Creating </UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '225px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const DocsText = () => {
  return (
    <UsewebText
      text={`Login`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '27px',
        textAlign: 'center',
      }}
    />
  )
}
