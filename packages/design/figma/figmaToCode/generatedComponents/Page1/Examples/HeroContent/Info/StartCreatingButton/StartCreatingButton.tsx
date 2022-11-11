import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function StartCreatingButton() {
  return (
    <Wrapper>
      <ButtonText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='StartCreatingButton'
      sx={{
        display: 'grid',
        width: '273px',
        height: '44px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '6.409999847412109px',
        gridAutoFlow: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '25px',
        paddingRight: '25px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
      name='start creating button'
    >
      {children}
    </MuiButton>
  )
}

const ButtonText = () => {
  return (
    <UsewebText
      text={'Start Creating'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 15,
        textAlign: 'CENTER',
        fontFamily: 'Roboto',
        lineHeight: '24px',
      }}
    />
  )
}
