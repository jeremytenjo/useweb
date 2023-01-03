import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

import BannerImage from './containers/BannerImage/BannerImage'
import CreatorList from './containers/CreatorList/CreatorList'

export default function CreatorCategoryPreview() {
  return (
    <Wrapper>
      <BannerImage />
      <CreatorList />
      <UsewebButton name='ShowMoreButton'>Show more gaming creators</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='CreatorCategoryPreview' sx={{}}>
      {children}
    </UsewebBox>
  )
}
