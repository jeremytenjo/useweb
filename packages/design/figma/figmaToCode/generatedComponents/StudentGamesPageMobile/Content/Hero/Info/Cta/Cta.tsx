import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Button from './Button/Button'

export default function Cta() {
  return (
    <Wrapper>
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
        height: '143px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        alignContent: 'start',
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
        'Our students everything A-B about how to build, script, and market games! Here you can submit a game youve created after finishing one of our courses!'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '21.700000762939453px',
        textAlign: 'center',
      }}
    />
  )
}
