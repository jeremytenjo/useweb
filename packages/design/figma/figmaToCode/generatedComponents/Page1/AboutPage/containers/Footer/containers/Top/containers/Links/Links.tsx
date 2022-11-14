import React from 'react'
import Box from '@useweb/ui/Box'

import Item from './containers/Item/Item'
import Item1 from './containers/Item/Item'
import Item2 from './containers/Item/Item'

export default function Links() {
  return (
    <Wrapper>
      <Item />
      <Item1 />
      <Item2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Links'
      sx={{
        display: 'grid',
        width: '529px',
        height: '262px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '25px',
      }}
    >
      {children}
    </Box>
  )
}
