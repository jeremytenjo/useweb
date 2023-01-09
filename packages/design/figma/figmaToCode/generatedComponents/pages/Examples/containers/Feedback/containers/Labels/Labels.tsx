import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Issue from './containers/Issue/Issue'
import Idea from './containers/Idea/Idea'
import Other from './containers/Other/Other'

export type LabelsProps = any

export default function Labels() {
  return (
    <Wrapper>
      <Issue />
      <Idea />
      <Other />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Labels'
      sx={{
        display: 'grid',
        width: '285.62px',
        height: '111px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
