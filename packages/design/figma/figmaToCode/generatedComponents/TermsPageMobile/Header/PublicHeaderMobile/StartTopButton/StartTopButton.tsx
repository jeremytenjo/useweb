import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function StartTopButton() {
  return (
    <Wrapper>
      <StartCreatingForFreeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='StartTopButton'
      sx={{
        display: 'grid',
        width: '361px',
        height: '39px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '94px',
        paddingRight: '94px',
        paddingTop: '8px',
        paddingBottom: '8px',
      }}
      name='start top button'
    >
      {children}
    </MuiButton>
  )
}

const StartCreatingForFreeText = () => {
  return (
    <UsewebText
      text={'Start Creating for Free!'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '22.5px',
        textAlign: 'center',
      }}
    />
  )
}
