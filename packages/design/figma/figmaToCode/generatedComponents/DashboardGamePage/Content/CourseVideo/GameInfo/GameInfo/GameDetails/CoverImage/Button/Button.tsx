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
        width: '163.31px',
        height: '36.24px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        gridAutoFlow: 'column',
        gridGap: '6.0394368171691895px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '18.118310928344727px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '18.118310928344727px',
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
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '18.118310928344727px',
        textAlign: 'left',
      }}
    />
  )
}
