import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import StartCreatingButton from './containers/StartCreatingButton/StartCreatingButton'

export default function Info() {
  return (
    <Wrapper>
      <TitleText0 />
      <DescriptionText1 />
      <StartCreatingButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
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

const TitleText0 = () => {
  return (
    <UsewebText
      text={'Learn to CreateRoblox games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 100,
        fontSize: 60,
        fontFamily: 'Inter',
        lineHeight: '68px',
        textAlign: 'left',
      }}
    />
  )
}

const DescriptionText1 = () => {
  return (
    <UsewebText
      text={
        'Start your game design journey with interactive and engaging courses. Taught by developers, for developers'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 20,
        fontFamily: 'Roboto',
        lineHeight: '27.200000762939453px',
        textAlign: 'left',
      }}
    />
  )
}
