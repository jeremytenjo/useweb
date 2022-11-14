import React from 'react'
import Box from '@useweb/ui/Box'

import Left from './Left/Left'
import Right from './Right/Right'

export default function Form() {
  return (
    <Wrapper>
      <Left />
      <Right />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '255px',
        height: '173.97px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '34.47632598876953px',
        paddingTop: '17.238162994384766px',
        paddingBottom: '17.238162994384766px',
      }}
    >
      {children}
    </Box>
  )
}
