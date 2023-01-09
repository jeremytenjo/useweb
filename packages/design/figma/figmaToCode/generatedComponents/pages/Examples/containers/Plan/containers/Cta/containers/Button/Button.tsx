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
        width: '100%',
        height: '33px',
        color: 'rgba(255, 187, 187, 1)',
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
    </UsewebButton>
  )
}
