import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function Button() {
  return (
    <Wrapper>
      <Button0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '236.61px',
        height: '41.79px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '5.197182655334473px',
        gridAutoFlow: 'column',
        gridGap: '6.929576873779297px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '20.78873062133789px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20.78873062133789px',
      }}
      name='button'
    >
      {children}
    </UsewebButton>
  )
}

const Button0Text = () => {
  return (
    <UsewebText
      text={`Choose Plan`}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 12.12675952911377,
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
        textAlign: 'left',
      }}
    />
  )
}
