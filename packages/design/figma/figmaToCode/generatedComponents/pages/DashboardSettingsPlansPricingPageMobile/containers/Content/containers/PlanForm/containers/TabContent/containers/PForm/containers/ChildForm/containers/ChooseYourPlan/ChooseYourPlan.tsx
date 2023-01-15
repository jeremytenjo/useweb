import React from 'react'
import Box from '@useweb/ui/Box'

import PriceTable from './containers/PriceTable/PriceTable'

export type ChooseYourPlanProps = any

export default function ChooseYourPlan() {
  return (
    <Wrapper>
      <PriceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ChooseYourPlan'
      sx={{
        display: 'grid',
        alignContent: 'start',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
