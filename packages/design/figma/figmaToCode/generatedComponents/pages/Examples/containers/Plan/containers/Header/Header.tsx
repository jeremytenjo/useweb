import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Info from './containers/Info/Info'

export default function Header() {
  return (
    <Wrapper>
      <IndividualPlanText />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Header'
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

const IndividualPlanText = () => {
  return (
    <UsewebText
      text={`Individual plan`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 12.126760482788086,
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
        textAlign: 'left',
      }}
    />
  )
}
