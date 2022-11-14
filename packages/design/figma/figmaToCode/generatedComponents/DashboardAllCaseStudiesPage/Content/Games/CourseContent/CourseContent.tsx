import React from 'react'
import Box from '@useweb/ui/Box'

import OtherAmazonCaseStdi from './OtherAmazonCaseStdi/OtherAmazonCaseStdi'

export default function CourseContent() {
  return (
    <Wrapper>
      <OtherAmazonCaseStdi />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1102px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
