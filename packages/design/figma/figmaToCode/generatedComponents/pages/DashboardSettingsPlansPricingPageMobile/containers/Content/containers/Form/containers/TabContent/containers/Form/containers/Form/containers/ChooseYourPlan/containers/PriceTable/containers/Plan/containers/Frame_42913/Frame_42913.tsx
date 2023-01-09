import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame_42919 from './containers/Frame_42919/Frame_42919'

export type Frame_42913Props = any

export default function Frame_42913() {
  return (
    <Wrapper>
      <SchoolPlanText />
      <Frame_42919 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_42913'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '236.61px',
        height: '160.25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const SchoolPlanText = () => {
  return (
    <UsewebText
      text={`school plan`}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 12.126760482788086,
        lineHeight: '20.78873062133789px',
        textAlign: 'left',
      }}
    />
  )
}
