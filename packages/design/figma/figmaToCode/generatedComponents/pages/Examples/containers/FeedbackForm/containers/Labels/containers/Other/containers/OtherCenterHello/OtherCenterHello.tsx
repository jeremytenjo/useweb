import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconOtherIcon from '../../../../../../../../../../icons/IconOther/IconOther'

export default function OtherCenterHello() {
  return (
    <Wrapper>
      <IconOtherIcon sx={{}} viewBox='0 0 35 7' />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='OtherCenterHello' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const TitleText = () => {
  return <UsewebText text={`Other`} sx={{}} />
}
