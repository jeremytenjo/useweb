import React from 'react'
import Box from '@useweb/ui/Box'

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
    <Box
      data-id='SettingsPagesTabs'
      sx={{
        display: 'grid',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
