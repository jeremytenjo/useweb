import React from 'react'
import Box from '@useweb/ui/Box'

import Item from './containers/Item/Item'
import Item from './containers/Item/Item'
import Item from './containers/Item/Item'

export default function Links() {
  return (
    <Wrapper>
      <Item />
      <Item />
      <Item />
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
