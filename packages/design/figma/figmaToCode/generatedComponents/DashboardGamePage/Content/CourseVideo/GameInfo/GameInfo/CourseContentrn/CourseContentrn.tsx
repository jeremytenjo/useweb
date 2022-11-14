import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import List from './List/List'

export default function CourseContentrn() {
  return (
    <Wrapper>
      <RequirementsText />
      <List />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseContentrn'
      sx={{
        display: 'grid',
        width: '100%',
        height: '166px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </Box>
  )
}

const RequirementsText = () => {
  return (
    <UsewebText
      text={'Requirements'}
      sx={{
        width: '100%',
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 17,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
