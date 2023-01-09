import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_177 from './containers/Frame_177/Frame_177'
import Frame_191 from './containers/Frame_191/Frame_191'

export type Frame_192Props = any

export default function Frame_192() {
  return (
    <Wrapper>
      <Frame_177 />
      <Frame_191 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_192'
      sx={{
        display: 'grid',
        width: '1325.07px',
        height: '96.27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '466.1507873535156px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
