import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CreatorQuery from './containers/CreatorQuery/CreatorQuery'

export type CreatorSearchTextfieldProps = any

export default function CreatorSearchTextfield() {
  return (
    <Wrapper>
      <CreatorQuery />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CreatorSearchTextfield'
      sx={{
        display: 'grid',
        alignContent: 'start',
        position: 'relative',
        overflow: 'hidden',
        width: '238.2px',
        height: '36px',
        borderRadius: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </UsewebBox>
  )
}
