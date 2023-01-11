import React from 'react'
import Button from '@useweb/ui/Button'
import Button from '@useweb/ui/Button'

export type ButtonProps = any

export default function Button() {
  return (
    <Wrapper>
      <Button name='Button0'>Button0</Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Button
      data-id='Button'
      sx={{
        display: 'grid',
        width: '273px',
        height: '44px',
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
      name='button'
    >
      {children}
    </Button>
  )
}
