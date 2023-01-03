import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebSelect from '@useweb/ui/Select'

import Form from './containers/Form/Form'

export default function Content() {
  return (
    <Wrapper>
      <SettingsText />
      <UsewebSelect name='' label='' options={[{ value: 'option', label: 'Option 1' }]} />
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Content' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const SettingsText = () => {
  return <UsewebText text={`Settings`} sx={{}} />
}
