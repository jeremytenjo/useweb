import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame_42918 from './containers/Frame_42918/Frame_42918'

export type Frame_42919Props = any

export default function Frame_42919() {
  return (
    <Wrapper>
      <Frame_42918 />
      <ForMostBusinessesText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_42919'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '125.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10.394365310668945px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const ForMostBusinessesText = () => {
  return (
    <UsewebText
      text={`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris nulla tellus`}
      sx={{
        width: '100%',
        color: 'rgba(60, 67, 83, 1)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: '20.78873062133789px',
        textAlign: 'left',
      }}
    />
  )
}
