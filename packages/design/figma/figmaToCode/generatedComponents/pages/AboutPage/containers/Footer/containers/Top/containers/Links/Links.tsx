import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import Item from './containers/Item/Item'

export type LinksProps = any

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
