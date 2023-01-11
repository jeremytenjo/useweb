import React from 'react'
import Button from '@useweb/ui/Button'
import Text from '@useweb/ui/Text'

export type ButtonProps = any

export default function Button() {
  return (
    <Wrapper>
      <Text
        text={`Start Creating`}
        sx={{
          color: 'rgba(0, 31, 69, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '18.75px',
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
        width: '141px',
        height: '45px',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '20px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '13px',
        paddingBottom: '13px',
      }}
      name='button'
    >
      {children}
    </Button>
  )
}
