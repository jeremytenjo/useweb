import React from 'react'
import MuiButton from '@useweb/ui/Button'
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
    <MuiButton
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
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '20.78873062133789px',
        paddingRight: '20.78873062133789px',
        paddingTop: '10.394365310668945px',
        paddingBottom: '10.394365310668945px',
      }}
      name='button'
    >
      {children}
    </MuiButton>
  )
}

const Button0Text = () => {
  return (
    <UsewebText
      text={'Choose Plan'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 12.12675952911377,
        textAlign: 'CENTER',
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
      }}
    />
  )
}
