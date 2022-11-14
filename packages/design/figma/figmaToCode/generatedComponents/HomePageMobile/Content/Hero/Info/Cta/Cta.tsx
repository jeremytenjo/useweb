import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Video from './Video/Video'
import Button from './Button/Button'

export default function Cta() {
  return (
    <Wrapper>
      <Video />
      <EhyaClassIsASoftText />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Cta'
      sx={{
        display: 'grid',
        width: '323.2px',
        height: '390px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const EhyaClassIsASoftText = () => {
  return (
    <UsewebText
      text={
        'Start your game design journey with interactive and engaging courses. Taught by developers, for developers'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '23.423215866088867px',
        textAlign: 'left',
      }}
    />
  )
}
