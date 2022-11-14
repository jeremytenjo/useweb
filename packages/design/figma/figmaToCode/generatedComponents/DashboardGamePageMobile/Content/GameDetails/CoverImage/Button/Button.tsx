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
        width: '100px',
        height: '39.6px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        gridAutoFlow: 'column',
        gridGap: '6.643380165100098px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '19.93014144897461px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '19.93014144897461px',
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
        fontSize: 11.289473533630371,
        fontFamily: 'Poppins',
        lineHeight: '19.93014144897461px',
        textAlign: 'left',
      }}
    />
  )
}
