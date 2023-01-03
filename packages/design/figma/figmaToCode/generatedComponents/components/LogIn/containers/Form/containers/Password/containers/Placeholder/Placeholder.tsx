import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import EyeIcon from '../../../../../../../../icons/Eye/Eye'

export default function Placeholder() {
  return (
    <Wrapper>
      <Placeholder0Text />
      <EyeIcon sx={{}} viewBox='0 0 13.04669189453125 11.033447265625' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Placeholder' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Placeholder0Text = () => {
  return <UsewebText text={`Placeholder`} sx={{}} />
}
