import React from 'react'
import Box from '@useweb/ui/Box'

import PlanInfo from './PlanInfo/PlanInfo'
import PlanInfo1 from './PlanInfo/PlanInfo'

export default function BillingInfo() {
  return (
    <Wrapper>
      <PlanInfo />
      <PlanInfo1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BillingInfo'
      sx={{
        display: 'grid',
        width: '1583px',
        height: '257px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '40px',
      }}
    >
      {children}
    </Box>
  )
}
