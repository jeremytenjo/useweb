import React from 'react'
import Box from '@useweb/ui/Box'

import TypeGame from './TypeGame/TypeGame'
import TypeCaseStudie from './TypeCaseStudie/TypeCaseStudie'

export default function VideoThumb() {
  return (
    <Wrapper>
      <TypeGame />
      <TypeCaseStudie />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoThumb'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
