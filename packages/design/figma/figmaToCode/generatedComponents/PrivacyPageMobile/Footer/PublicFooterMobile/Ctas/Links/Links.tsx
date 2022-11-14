import React from 'react'
import Box from '@useweb/ui/Box'

import Item from './Item/Item'
import Item1 from './Item/Item'
import Item2 from './Item/Item'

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
        width: '283px',
        height: '479px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '44px',
      }}
    >
      {children}
    </Box>
  )
}
