import React from 'react'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'

import BannerImage from './containers/BannerImage/BannerImage'
import CreatorList from './containers/CreatorList/CreatorList'

export type CreatorCategoryPreviewProps = any

export default function CreatorCategoryPreview() {
  return (
    <Wrapper>
      <BannerImage />
      <CreatorList />
      <Button name='ShowMoreButton'>Show more gaming creators</Button>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CreatorCategoryPreview'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '470px',
        height: '732px',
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
    </Box>
  )
}
