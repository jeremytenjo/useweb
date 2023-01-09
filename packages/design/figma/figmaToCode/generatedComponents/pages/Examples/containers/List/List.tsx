import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Inner from './containers/Inner/Inner'

export type ListProps = any

export default function List() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='List'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1440px',
        height: '90px',
        color: 'rgba(0, 17, 77, 1)',
        backgroundColor: 'rgba(0, 17, 77, 1)',
        gridAutoFlow: 'row',
        gridGap: '-178px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
