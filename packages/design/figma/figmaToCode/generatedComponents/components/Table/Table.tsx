import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Row from './containers/Row/Row'

export type TableProps = any

export default function Table() {
  return (
    <Wrapper>
      <Row />
      <Row />
      <Row />
      <Row />
      <Row />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Table'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '105px',
        height: '135px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
