import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Center() {
  return (
    <Wrapper>
      <IconIssueIcon />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Center'
      sx={{
        display: 'grid',
        width: '47.62px',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const TitleText = () => {
  return (
    <UsewebText
      text={'Issue'}
      sx={{
        color: 'rgba(74, 85, 104, 1)',
        fontWeight: 600,
        fontSize: 14,
        fontFamily: 'Roboto',
        lineHeight: '14px',
        textAlign: 'center',
      }}
    />
  )
}
