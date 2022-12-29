import React from 'react'
import UsewebLink from '@useweb/ui/Link'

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
    <UsewebLink
      data-id='Links'
      sx={{
        display: 'grid',
        width: '529px',
        height: '262px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '25px',
      }}
      href='/s'
    >
      {children}
    </UsewebLink>
  )
}
