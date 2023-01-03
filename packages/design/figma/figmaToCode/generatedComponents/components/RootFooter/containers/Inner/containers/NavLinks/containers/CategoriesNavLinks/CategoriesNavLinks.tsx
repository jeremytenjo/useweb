import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import Header from './containers/Header/Header'
import Content from './containers/Content/Content'

export default function CategoriesNavLinks() {
  return (
    <Wrapper>
      <Header />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='CategoriesNavLinks'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '87px',
        height: '306.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '19.390625px',
        paddingBottom: '40px',
      }}
      href='/categories nav s'
    >
      {children}
    </UsewebLink>
  )
}
