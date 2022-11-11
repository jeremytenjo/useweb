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
        width: '273px',
        height: '44px',
        background:
          'linear-gradient(0deg, rgba(0, 51, 98, 1) 0%, rgba(0, 47, 118, 1) 100%)',
        borderRadius: '6.409999847412109px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '25px',
        paddingRight: '25px',
        paddingTop: '10px',
        paddingBottom: '10px',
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
      text={'Start your Journey'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 14,
        textAlign: 'CENTER',
        fontFamily: 'Poppins',
        lineHeight: '24px',
      }}
    />
  )
}
