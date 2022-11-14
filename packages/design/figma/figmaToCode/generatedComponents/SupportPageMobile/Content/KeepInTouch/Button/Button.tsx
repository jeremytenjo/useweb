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
        width: '154px',
        height: '41px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '2.5284438133239746px',
        gridAutoFlow: 'column',
        gridGap: '3.371258497238159px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '10.113775253295898px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '10.113775253295898px',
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
      text={'Send Message'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '10.113775253295898px',
        textAlign: 'left',
      }}
    />
  )
}
