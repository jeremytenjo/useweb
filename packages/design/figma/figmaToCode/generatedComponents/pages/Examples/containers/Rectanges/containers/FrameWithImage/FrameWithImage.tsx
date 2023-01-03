import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../icons/Innerimage/Innerimage'

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon sx={{}} viewBox='0 0 172.14208984375 172.14208984375' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='FrameWithImage' sx={{}}>
      {children}
    </UsewebBox>
  )
}
