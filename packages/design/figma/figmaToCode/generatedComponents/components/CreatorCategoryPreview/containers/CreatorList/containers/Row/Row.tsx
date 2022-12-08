import React from 'react'
import Box from '@useweb/ui/Box'

import CreatorThumb from './containers/CreatorThumb/CreatorThumb'
import CreatorThumb1 from './containers/CreatorThumb/CreatorThumb'

export default function Row() {
  return (
    <Wrapper>
      <CreatorThumb />
      <CreatorThumb1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        width: '430px',
        height: '270px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '22px',
      }}
    >
      {children}
    </Box>
  )
}
