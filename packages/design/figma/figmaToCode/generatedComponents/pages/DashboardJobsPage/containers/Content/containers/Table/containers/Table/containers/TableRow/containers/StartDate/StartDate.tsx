import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CalendarBlank from './containers/CalendarBlank/CalendarBlank'

export default function StartDate() {
  return (
    <Wrapper>
      <CalendarBlank />
      <TextText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StartDate'
      sx={{
        display: 'grid',
        width: '755px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}

const TextText = () => {
  return (
    <UsewebText
      text={'Today, 19:40'}
      sx={{
        color: 'rgba(28, 28, 28, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '18px',
        textAlign: 'left',
      }}
    />
  )
}
