import React from 'react'
import Box from '@useweb/ui/Box'

import Title from './Title/Title'

export default function Video() {
  return (
    <Wrapper>
      <Title />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Video'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '320px',
        height: '166px',
        borderRadius: '11px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '176px',
        paddingRight: '176px',
        paddingTop: '81px',
        paddingBottom: '81px',
      }}
    >
      {children}
    </Box>
  )
}
