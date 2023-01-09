import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebButton from '@useweb/ui/Button'

export type ButtonProps = any

export default function Button() {
  return (
    <Wrapper>
      <UsewebButton name='Button0'>Button0</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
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
    </UsewebButton>
  )
}
