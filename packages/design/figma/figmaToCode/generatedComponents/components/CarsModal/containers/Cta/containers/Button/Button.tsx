import React from 'react'
import Button from '@useweb/ui/Button'
import Text from '@useweb/ui/Text'

export type ButtonProps = any

export default function Button() {
  return (
    <Wrapper>
      <Text
        text={`Cancel`}
        sx={{
          color: 'rgba(4, 15, 5, 1)',
          fontWeight: 700,
          fontSize: 14,
          lineHeight: '16.94318199157715px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Button
      data-id='Button'
      sx={{
        display: 'grid',
        width: '111px',
        height: '35px',
        backgroundColor: 'rgba(249, 249, 249, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '31px',
        paddingRight: '31px',
        paddingTop: '9px',
        paddingBottom: '9px',
      }}
      name='button'
    >
      {children}
    </Button>
  )
}
