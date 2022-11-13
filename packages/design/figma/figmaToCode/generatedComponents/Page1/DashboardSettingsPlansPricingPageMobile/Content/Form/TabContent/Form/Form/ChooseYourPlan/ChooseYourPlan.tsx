import React from 'react'
import Box from '@useweb/ui/Box'

import ContentHidden from './ContentHidden/ContentHidden'
import PriceTable from './PriceTable/PriceTable'

export default function ChooseYourPlan() {
  return (
    <Wrapper>
      <ContentHidden />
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
        width: '304.9px',
        height: '1349.34px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
