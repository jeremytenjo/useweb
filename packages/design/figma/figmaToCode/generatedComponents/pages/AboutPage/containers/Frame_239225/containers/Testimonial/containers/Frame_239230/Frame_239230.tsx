import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_239231 from './containers/Frame_239231/Frame_239231'

export type Frame_239230Props = any

export default function Frame_239230() {
  return (
    <Wrapper>
      <Frame_239231 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239230'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1385.07px',
        height: '624.03px',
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
