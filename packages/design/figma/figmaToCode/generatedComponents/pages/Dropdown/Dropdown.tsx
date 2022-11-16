import React from 'react'
import Box from '@useweb/ui/Box'

import StateDefaultOpenFalse from './containers/StateDefaultOpenFalse/StateDefaultOpenFalse'
import StateDefaultOpenTrue from './containers/StateDefaultOpenTrue/StateDefaultOpenTrue'
import StateHoverOpenFalse from './containers/StateHoverOpenFalse/StateHoverOpenFalse'
import StateHoverOpenTrue from './containers/StateHoverOpenTrue/StateHoverOpenTrue'
import StateFocusedOpenFalse from './containers/StateFocusedOpenFalse/StateFocusedOpenFalse'
import StateFocusedOpenTrue from './containers/StateFocusedOpenTrue/StateFocusedOpenTrue'
import StatePressedOpenFalse from './containers/StatePressedOpenFalse/StatePressedOpenFalse'
import StatePressedOpenTrue from './containers/StatePressedOpenTrue/StatePressedOpenTrue'
import StateDisabledOpenFalse from './containers/StateDisabledOpenFalse/StateDisabledOpenFalse'
import StateDisabledOpenTrue from './containers/StateDisabledOpenTrue/StateDisabledOpenTrue'

export default function Dropdown() {
  return (
    <Wrapper>
      <StateDefaultOpenFalse />
      <StateDefaultOpenTrue />
      <StateHoverOpenFalse />
      <StateHoverOpenTrue />
      <StateFocusedOpenFalse />
      <StateFocusedOpenTrue />
      <StatePressedOpenFalse />
      <StatePressedOpenTrue />
      <StateDisabledOpenFalse />
      <StateDisabledOpenTrue />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dropdown'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
