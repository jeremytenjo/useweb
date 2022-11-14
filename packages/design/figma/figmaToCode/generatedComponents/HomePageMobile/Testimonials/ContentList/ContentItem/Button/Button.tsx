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
        width: '119.49px',
        height: '36.01px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '4.803473472595215px',
        gridAutoFlow: 'column',
        gridGap: '6.404631614685059px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '19.21389389038086px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '19.21389389038086px',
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
      text={'Build this Game'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 11.208105087280273,
        fontFamily: 'Poppins',
        lineHeight: '19.21389389038086px',
        textAlign: 'left',
      }}
    />
  )
}
