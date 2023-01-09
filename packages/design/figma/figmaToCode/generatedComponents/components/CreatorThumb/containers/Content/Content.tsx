import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CreatorStats from './containers/CreatorStats/CreatorStats'
import CtAs from './containers/CtAs/CtAs'

export type ContentProps = any

export default function Content() {
  return (
    <Wrapper>
      <CreatorStats />
      <CtAs />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Content'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '164px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
