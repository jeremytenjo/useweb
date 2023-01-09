import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_42909 from './containers/Frame_42909/Frame_42909'
import Frame_42910 from './containers/Frame_42910/Frame_42910'
import Frame_42911 from './containers/Frame_42911/Frame_42911'
import Frame_42912 from './containers/Frame_42912/Frame_42912'

export type Frame_42914Props = any

export default function Frame_42914() {
  return (
    <Wrapper>
      <Frame_42909 />
      <Frame_42910 />
      <Frame_42911 />
      <Frame_42912 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_42914'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '235.61px',
        height: '125.58px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
