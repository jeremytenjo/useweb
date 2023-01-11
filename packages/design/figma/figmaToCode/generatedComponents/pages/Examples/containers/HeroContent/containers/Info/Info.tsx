import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Button from '@useweb/ui/Button'

export type InfoProps = any

export default function Info() {
  return (
    <Wrapper>
      <Text
        text={`Learn to CreateRoblox games`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 100,
          fontSize: 60,
          lineHeight: '68px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`Start your game design journey with interactive and engaging courses. Taught by developers, for developers`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 400,
          fontSize: 20,
          lineHeight: '27.200000762939453px',
          textAlign: 'left',
        }}
      />
      <Button name='StartCreatingButton'>Start Creating</Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '504px',
        height: '325px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '32px',
      }}
    >
      {children}
    </Box>
  )
}
