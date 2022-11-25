import React from 'react'
import Box from '@useweb/ui/Box'

import TableTitle from './containers/TableTitle/TableTitle'
import TableRow from './containers/TableRow/TableRow'
import TableRow2 from './containers/TableRow/TableRow'
import TableRow3 from './containers/TableRow/TableRow'
import TableRow4 from './containers/TableRow/TableRow'
import TableRow5 from './containers/TableRow/TableRow'
import TableRow6 from './containers/TableRow/TableRow'
import TableRow7 from './containers/TableRow/TableRow'
import TableRow8 from './containers/TableRow/TableRow'
import TableRow9 from './containers/TableRow/TableRow'
import TableRow10 from './containers/TableRow/TableRow'
import TableRow11 from './containers/TableRow/TableRow'
import TableRow12 from './containers/TableRow/TableRow'
import TableRow13 from './containers/TableRow/TableRow'
import TableRow14 from './containers/TableRow/TableRow'
import TableRow15 from './containers/TableRow/TableRow'
import TableRow16 from './containers/TableRow/TableRow'
import TableRow17 from './containers/TableRow/TableRow'
import TableRow18 from './containers/TableRow/TableRow'
import TableRow19 from './containers/TableRow/TableRow'
import TableRow20 from './containers/TableRow/TableRow'

export default function Table() {
  return (
    <Wrapper>
      <TableTitle />
      <TableRow />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
      <TableRow9 />
      <TableRow10 />
      <TableRow11 />
      <TableRow12 />
      <TableRow13 />
      <TableRow14 />
      <TableRow15 />
      <TableRow16 />
      <TableRow17 />
      <TableRow18 />
      <TableRow19 />
      <TableRow20 />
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
        height: '840px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
