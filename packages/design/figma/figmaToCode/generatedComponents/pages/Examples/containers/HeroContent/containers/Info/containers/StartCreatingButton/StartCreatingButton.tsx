import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebButton from '@useweb/ui/Button'

export type StartCreatingButtonProps = any

export default function StartCreatingButton() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Button</UsewebButton>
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
