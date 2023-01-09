import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_192 from './containers/Frame_192/Frame_192'

export type Frame_239233Props = any

export default function Frame_239233() {
  return (
    <Wrapper>
      <Frame_192 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239233'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1345.07px',
        height: '116.27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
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
