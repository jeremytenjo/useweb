import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Tab from './containers/Tab/Tab'
import Tab1 from './containers/Tab/Tab'
import Tab2 from './containers/Tab/Tab'

export default function SettingsPagesTabs() {
  return (
    <Wrapper>
      <Tab />
      <Tab1 />
      <Tab2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='SettingsPagesTabs' sx={{}}>
      {children}
    </UsewebBox>
  )
}
