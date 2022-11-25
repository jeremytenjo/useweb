import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Copyright() {
  return (
    <Wrapper>
      <SnowText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Copyright'
      sx={{
        display: 'grid',
        width: '115px',
        height: '18px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}

const SnowText = () => {
  return (
    <UsewebText
      text={'2022 Social Seed'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '18px',
        textAlign: 'left',
      }}
    />
  )
}
