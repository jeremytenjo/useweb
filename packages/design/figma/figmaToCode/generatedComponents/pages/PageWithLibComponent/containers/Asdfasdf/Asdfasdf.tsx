import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import HolaHola from './containers/HolaHola/HolaHola'

export type AsdfasdfProps = any

export default function Asdfasdf() {
  return (
    <Wrapper>
      <HolaHola />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Asdfasdf'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '104px',
        height: '114px',
        color: 'rgba(241, 235, 255, 1)',
        backgroundColor: 'rgba(241, 235, 255, 1)',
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
