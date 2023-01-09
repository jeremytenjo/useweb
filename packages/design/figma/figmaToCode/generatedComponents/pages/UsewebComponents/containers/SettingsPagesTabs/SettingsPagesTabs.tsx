import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Tab from './containers/Tab/Tab'

export type SettingsPagesTabsProps = any

export default function SettingsPagesTabs() {
  return (
    <Wrapper>
      <Tab />
      <Tab />
      <Tab />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='SettingsPagesTabs'
      sx={{
        display: 'grid',
        width: '247px',
        height: '19px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
