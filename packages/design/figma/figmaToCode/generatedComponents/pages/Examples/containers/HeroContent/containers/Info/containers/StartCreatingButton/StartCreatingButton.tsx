import React from 'react'
import UsewebButton from '@useweb/ui/Button'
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
    <UsewebButton
      data-id='StartCreatingButton'
      sx={{
        display: 'grid',
        width: '273px',
        height: '44px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '6.409999847412109px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '25px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '25px',
      }}
      name='start creating button'
    >
      {children}
    </UsewebButton>
  )
}

const ButtonText = () => {
  return (
    <UsewebText
      text={`Start Creating`}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Roboto',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
