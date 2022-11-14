import React from 'react'
import Box from '@useweb/ui/Box'

import Option from './Option/Option'
import Option1 from './Option/Option'
import Option2 from './Option/Option'
import Option3 from './Option/Option'

export default function SettingsDropdownOptions() {
  return (
    <Wrapper>
      <Option />
      <Option1 />
      <Option2 />
      <Option3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SettingsDropdownOptions'
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
