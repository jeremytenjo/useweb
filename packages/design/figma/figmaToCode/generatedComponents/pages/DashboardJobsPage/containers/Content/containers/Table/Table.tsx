import React from 'react'
import Box from '@useweb/ui/Box'

import FunctionBar from './containers/FunctionBar/FunctionBar'
import Table1 from './containers/Table/Table'
import Pagination from './containers/Pagination/Pagination'

export default function Table() {
  return (
    <Wrapper>
      <FunctionBar />
      <Table1 />
      <Pagination />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Table'
      sx={{
        display: 'grid',
        width: '100%',
        height: '972px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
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
