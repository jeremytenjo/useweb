import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconIdeaIcon from '../../../../../../../../../../icons/IconIdea/IconIdea'

export default function Center() {
  return (
    <Wrapper>
      <IconIdeaIcon sx={{}} viewBox='0 0 28 46.577392578125' />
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
  return <UsewebText text={`Idea`} sx={{}} />
}
