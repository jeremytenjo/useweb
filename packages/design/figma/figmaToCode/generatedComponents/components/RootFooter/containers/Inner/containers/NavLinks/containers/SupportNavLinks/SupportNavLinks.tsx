import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import Header from './containers/Header/Header'
import Content from './containers/Content/Content'

export default function SupportNavLinks() {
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
      data-id='SupportNavLinks'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '173px',
        height: '186.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '19.390625px',
        paddingBottom: '40px',
      }}
      href='/support nav s'
    >
      {children}
    </UsewebLink>
  )
}
