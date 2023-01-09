import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CreatorThumb from '../../../../../CreatorThumb/CreatorThumb'

export type RowProps = any

export default function Row() {
  return (
    <Wrapper>
      <CreatorThumb />
      <CreatorThumb />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Row'
      sx={{
        display: 'grid',
        width: '430px',
        height: '270px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '22px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
