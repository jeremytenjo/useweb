import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import NameCompany from './containers/NameCompany/NameCompany'

export default function FeedbackCard() {
  return (
    <Wrapper>
      <NameCompany />
      <OmnisTotamMolestiaeDText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='FeedbackCard' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const OmnisTotamMolestiaeDText = () => {
  return (
    <UsewebText
      text={`Omnis totam molestiae delectus nemo alias nesciunt harum et. Nobis dolorum excepturi quod vel. Sunt est qui ab non dolores repellat rem impedit dolores. Ut ea rerum cum eum.`}
      sx={{}}
    />
  )
}
