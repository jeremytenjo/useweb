import React from 'react'
import Box from '@useweb/ui/Box'

import Row from './containers/Row/Row'

export type CreatorListProps = any

export default function CreatorList() {
  return (
    <Wrapper>
      <Row />
      <Row />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CreatorList'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '470px',
        height: '560px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
