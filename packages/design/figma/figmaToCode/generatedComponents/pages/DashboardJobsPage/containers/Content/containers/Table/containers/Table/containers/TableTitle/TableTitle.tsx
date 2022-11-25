import React from 'react'
import Box from '@useweb/ui/Box'

import Select from './containers/Select/Select'
import Creator from './containers/Creator/Creator'
import Product from './containers/Product/Product'
import Status from './containers/Status/Status'
import StartDate from './containers/StartDate/StartDate'
import EndDate from './containers/EndDate/EndDate'

export default function TableTitle() {
  return (
    <Wrapper>
      <Select />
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
      data-id='TableTitle'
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
