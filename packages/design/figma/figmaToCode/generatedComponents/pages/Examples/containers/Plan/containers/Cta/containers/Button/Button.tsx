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
        width: '100%',
        height: '33px',
        backgroundColor: 'rgba(255, 187, 187, 1)',
        borderRadius: '6.409999847412109px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '69px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '69px',
      }}
      name='button'
    >
      {children}
    </Button>
  )
}
