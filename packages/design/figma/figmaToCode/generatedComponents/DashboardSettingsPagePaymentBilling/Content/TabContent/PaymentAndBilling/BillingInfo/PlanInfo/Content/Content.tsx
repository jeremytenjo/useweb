import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239216 from './Frame239216/Frame239216'

export default function Content() {
  return (
    <Wrapper>
      <Frame239216 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '41px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30px',
        alignItems: 'center',
        alignContent: 'center',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}
