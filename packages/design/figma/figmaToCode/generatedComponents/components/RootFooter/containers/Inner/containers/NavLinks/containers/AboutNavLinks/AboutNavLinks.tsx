import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import Header from './containers/Header/Header'
import Content from './containers/Content/Content'

export default function AboutNavLinks() {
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
      data-id='AboutNavLinks'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '128px',
        height: '146.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '19.390625px',
        paddingBottom: '40px',
      }}
      href='/about nav s'
    >
      {children}
    </UsewebLink>
  )
}
