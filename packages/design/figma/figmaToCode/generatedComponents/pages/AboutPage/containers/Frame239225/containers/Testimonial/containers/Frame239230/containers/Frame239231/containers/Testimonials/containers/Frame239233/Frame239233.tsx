import React from 'react'
import Box from '@useweb/ui/Box'

import Frame192 from './containers/Frame192/Frame192'

export default function Frame239233() {
  return (
    <Wrapper>
      <Frame192 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239233'
      sx={{
        display: 'grid',
        width: '1345.07px',
        height: '116.27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
