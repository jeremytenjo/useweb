import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

import BannerImage from './containers/BannerImage/BannerImage'
import CreatorList from './containers/CreatorList/CreatorList'

export type CreatorCategoryPreviewProps = any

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
    <UsewebBox
      data-id='CreatorCategoryPreview'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '470px',
        height: '732px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '19px',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingBottom: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
