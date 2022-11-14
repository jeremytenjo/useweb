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
        width: '291px',
        height: '40px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '4.9750261306762695px',
        gridAutoFlow: 'column',
        gridGap: '6.633368492126465px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '19.900104522705078px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '19.900104522705078px',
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
      text={'Login'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '19.900104522705078px',
        textAlign: 'left',
      }}
    />
  )
}
