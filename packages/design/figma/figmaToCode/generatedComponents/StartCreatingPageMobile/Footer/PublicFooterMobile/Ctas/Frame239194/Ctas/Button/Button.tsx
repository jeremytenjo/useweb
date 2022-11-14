import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function Button() {
  return (
    <Wrapper>
      <LabelText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '114.63px',
        height: '37.26px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '14.81692886352539px',
        gridAutoFlow: 'column',
        gridGap: '7.408464431762695px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '14.81692886352539px',
        paddingRight: '14.81692886352539px',
        paddingTop: '9.631003379821777px',
        paddingBottom: '9.631003379821777px',
      }}
      name='button'
    >
      {children}
    </MuiButton>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Start Creating'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 11.85354232788086,
        fontFamily: 'Poppins',
        lineHeight: '17.78031349182129px',
        textAlign: 'center',
      }}
    />
  )
}
