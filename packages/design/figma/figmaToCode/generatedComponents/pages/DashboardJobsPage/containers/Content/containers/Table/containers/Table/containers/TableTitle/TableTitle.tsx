import React from 'react'
import Box from '@useweb/ui/Box'

import TableComponents from './containers/TableComponents/TableComponents'
import TableComponents1 from './containers/TableComponents/TableComponents'
import TableComponents2 from './containers/TableComponents/TableComponents'
import TableComponents3 from './containers/TableComponents/TableComponents'
import TableComponents4 from './containers/TableComponents/TableComponents'
import TableComponents5 from './containers/TableComponents/TableComponents'
import TableComponents6 from './containers/TableComponents/TableComponents'

export default function TableTitle() {
  return (
    <Wrapper>
      <TableComponents />
      <TableComponents1 />
      <TableComponents2 />
      <TableComponents3 />
      <TableComponents4 />
      <TableComponents5 />
      <TableComponents6 />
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
        borderColor: 'rgba(0, 0, 0, 1)',
        borderWidth: '1px',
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
