import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import YoutubeIconIcon from '../../../../icons/YoutubeIcon/YoutubeIcon'

export default function SocialIcon() {
  return (
    <Wrapper>
      <YoutubeIconIcon sx={{}} viewBox='0 0 24 16.859619140625' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='SocialIcon' sx={{}}>
      {children}
    </UsewebBox>
  )
}
