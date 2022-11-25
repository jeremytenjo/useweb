import React from 'react'
import Box from '@useweb/ui/Box'

import N from './containers/N/N'
import Creator from './containers/Creator/Creator'
import Product from './containers/Product/Product'
import Status from './containers/Status/Status'
import StartDate from './containers/StartDate/StartDate'
import EndDate from './containers/EndDate/EndDate'

export default function TableRow() {
  return (
    <Wrapper>
      <N />
      <Creator />
      <Product />
      <Status />
      <StartDate />
      <EndDate />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TableRow'
      sx={{
        display: 'grid',
        width: '1668px',
        height: '40px',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderBottom: '1px solid rgba(0, 0, 0, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
