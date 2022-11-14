import React from 'react'
import Box from '@useweb/ui/Box'

import OpenFalse from './OpenFalse/OpenFalse'

export default function SettingsDropdown() {
  return (
    <Wrapper>
      <OpenFalse />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SettingsDropdown'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
