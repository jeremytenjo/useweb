import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

import IconIssueIcon from '../../../../../../../../../../icons/IconIssue/IconIssue'

export type CenterProps = any

export default function Center() {
  return (
    <Wrapper>
      <IconIssueIcon
        sx={{ width: '46.62px', height: '40.58px' }}
        viewBox='0 0 46.622802734375 40.5751953125'
      />

      <Text
        text={`Issue`}
        sx={{
          color: 'rgba(74, 85, 104, 1)',
          fontWeight: 600,
          fontSize: 14,
          lineHeight: '14px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Center'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '47.62px',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
