import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Content from './containers/Content/Content'

export default function CreatorThumb() {
  return (
    <Wrapper>
      <Header />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='CreatorThumb' sx={{}}>
      {children}
    </UsewebBox>
  )
}
