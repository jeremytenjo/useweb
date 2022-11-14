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
        width: '45px',
        height: '173px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '6.409999847412109px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '25px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '25px',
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
      text={'Upgrade to  Pro'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
