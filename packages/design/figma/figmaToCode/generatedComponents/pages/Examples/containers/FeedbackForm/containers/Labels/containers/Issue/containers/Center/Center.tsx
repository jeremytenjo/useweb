import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconIssueIcon from '../../../../../../../../../../icons/IconIssue/IconIssue'

export default function Center() {
  return (
    <Wrapper>
      <IconIssueIcon sx={{}} viewBox='0 0 46.622802734375 40.5751953125' />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Center' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const TitleText = () => {
  return <UsewebText text={`Issue`} sx={{}} />
}
