import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type MessageProps = any

export default function Message() {
  return (
    <Wrapper>
      <ThankYouForGettingBaText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Message'
      sx={{
        display: 'grid',
        width: '100%',
        height: '54px',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(231, 231, 231, 1)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const ThankYouForGettingBaText = () => {
  return (
    <UsewebText
      text={`Thank you for getting back to so quickly!`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: '16.94318199157715px',
        textAlign: 'left',
      }}
    />
  )
}
