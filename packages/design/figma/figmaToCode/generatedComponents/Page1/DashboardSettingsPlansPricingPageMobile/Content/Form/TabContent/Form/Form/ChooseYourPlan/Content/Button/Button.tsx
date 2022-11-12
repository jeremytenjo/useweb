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
        width: '175.33px',
        height: '36.01px',
        borderColor: 'rgba(0, 31, 69, 1)',
        borderWidth: '2px',
        borderRadius: '4.803473472595215px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '6.404631614685059px',
        justifyContent: 'center',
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
      text={'Start for Free!'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 11.208105087280273,
        textAlign: 'center',
        fontFamily: 'Poppins',
        lineHeight: '19.21389389038086px',
      }}
    />
  )
}
