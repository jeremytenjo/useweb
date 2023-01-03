import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import SocialIcon from './containers/SocialIcon/SocialIcon'

export default function ComponentWithVariations() {
  return (
    <Wrapper>
      <SocialIcon />
      <BidsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='ComponentWithVariations' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const BidsText = () => {
  return <UsewebText text={`3 bids`} sx={{}} />
}
