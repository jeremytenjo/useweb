import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import PriceTable from './containers/PriceTable/PriceTable'

export default function ChooseYourPlan() {
  return (
    <Wrapper>
      <PriceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='ChooseYourPlan' sx={{}}>
      {children}
    </UsewebBox>
  )
}
