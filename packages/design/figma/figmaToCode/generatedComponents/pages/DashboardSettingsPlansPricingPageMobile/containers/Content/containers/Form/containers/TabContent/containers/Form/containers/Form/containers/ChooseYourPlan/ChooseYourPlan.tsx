import React from 'react'
import UsewebBox from '@useweb/ui/Box'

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
    <UsewebBox
      data-id='ChooseYourPlan'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '304.9px',
        height: '1349.34px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
