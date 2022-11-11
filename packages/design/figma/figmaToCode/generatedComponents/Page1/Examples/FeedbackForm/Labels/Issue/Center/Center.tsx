import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconIssueIcon from './IconIssue/IconIssue'

export default function Center() {
  return (
    <Wrapper>
      <IconIssueIcon
        sx={{ width: '46.62px', height: '40.58px', color: 'rgba(89, 21, 21, 1)' }}
        viewBox='0 0 46.622802734375 40.5751953125'
      />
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
        alignContent: 'auto',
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
        backgroundColor: 'rgba(74, 85, 104, 1)',
        fontWeight: 600,
        fontSize: 14,
        textAlign: 'CENTER',
        fontFamily: 'Roboto',
        lineHeight: '14px',
      }}
    />
  )
}
