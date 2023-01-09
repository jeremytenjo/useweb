import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Blue1 from './containers/Blue1/Blue1'
import Blue2 from './containers/Blue2/Blue2'
import Blue3 from './containers/Blue3/Blue3'
import Blue4 from './containers/Blue4/Blue4'

export type ColorsProps = any

export default function Colors() {
  return (
    <Wrapper>
      <Blue1 />
      <Blue2 />
      <Blue3 />
      <Blue4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Colors'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '300px',
        height: '200px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </UsewebBox>
  )
}
