import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Row from './containers/Row/Row'
import Row1 from './containers/Row/Row'

export default function CreatorList() {
  return (
    <Wrapper>
      <Row />
      <Row1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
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
    </UsewebBox>
  )
}
