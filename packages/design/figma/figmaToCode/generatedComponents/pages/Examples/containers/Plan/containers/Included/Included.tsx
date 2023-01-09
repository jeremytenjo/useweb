import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_42909 from './containers/Frame_42909/Frame_42909'
import Frame_42910 from './containers/Frame_42910/Frame_42910'

export type IncludedProps = any

export default function Included() {
  return (
    <Wrapper>
      <Frame_42909 />
      <Frame_42910 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Included'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '235.61px',
        height: '55.86px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
