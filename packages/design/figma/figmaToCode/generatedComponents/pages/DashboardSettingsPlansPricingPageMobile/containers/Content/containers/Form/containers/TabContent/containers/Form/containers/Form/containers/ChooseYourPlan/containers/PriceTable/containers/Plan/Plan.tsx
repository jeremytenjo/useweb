import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_42913 from './containers/Frame_42913/Frame_42913'
import Frame_42920 from './containers/Frame_42920/Frame_42920'
import Frame_42921 from './containers/Frame_42921/Frame_42921'

export type PlanProps = any

export default function Plan() {
  return (
    <Wrapper>
      <Frame_42913 />
      <Frame_42920 />
      <Line_253 />
      <Frame_42921 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Plan'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '304.9px',
        height: '459.28px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '10.394365310668945px',
        gridAutoFlow: 'row',
        gridGap: '20.78873062133789px',
        paddingLeft: '34.647884368896484px',
        paddingRight: '34.647884368896484px',
        paddingTop: '34.647884368896484px',
        paddingBottom: '34.647884368896484px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Line_253 = () => {
  return (
    <UsewebBox
      data-id='Line_253'
      sx={{
        width: '235.61px',
        height: '0px',
        borderWidth: '0.8661971092224121px',
        borderStyle: 'solid',
        borderColor: 'rgba(231, 234, 238, 1)',
      }}
    ></UsewebBox>
  )
}
