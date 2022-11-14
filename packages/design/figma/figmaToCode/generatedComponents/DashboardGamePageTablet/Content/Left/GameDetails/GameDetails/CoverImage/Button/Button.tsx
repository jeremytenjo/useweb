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
        width: '115px',
        height: '45.6px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        gridAutoFlow: 'column',
        gridGap: '7.649953365325928px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '22.949859619140625px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '22.949859619140625px',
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
      text={'Play Game'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 15.199999809265137,
        fontFamily: 'Poppins',
        lineHeight: '22.949859619140625px',
        textAlign: 'left',
      }}
    />
  )
}
