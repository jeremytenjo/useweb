import React from 'react'
import Button from '@useweb/ui/Button'
import Text from '@useweb/ui/Text'

export type ReplyButtonProps = any

export default function ReplyButton() {
  return (
    <Wrapper>
      <Text
        text={`Reply`}
        sx={{
          color: 'rgba(0, 136, 55, 1)',
          fontWeight: 600,
          fontSize: 13,
          lineHeight: '15.732954025268555px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Button
      data-id='ReplyButton'
      sx={{
        display: 'grid',
        width: '57px',
        height: '30px',
        backgroundColor: 'rgba(210, 255, 228, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '7px',
        paddingBottom: '7px',
      }}
      name='reply button'
    >
      {children}
    </Button>
  )
}
