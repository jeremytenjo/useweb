import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import PriceTable from './PriceTable/PriceTable'

export default function ChooseYourPlan() {
  return (
    <Wrapper>
      <Content />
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
        width: '360px',
        height: '1546.92px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingTop: '50px',
        paddingBottom: '50px',
      }}
    >
      {children}
    </Box>
  )
}
