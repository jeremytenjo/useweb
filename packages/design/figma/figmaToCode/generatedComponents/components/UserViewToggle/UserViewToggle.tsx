import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import CreatorViewTab from './containers/CreatorViewTab/CreatorViewTab'

export type UserViewToggleProps = any

export default function UserViewToggle() {
  return (
    <Wrapper>
      <CreatorViewTab />
      <CreatorViewTab />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='UserViewToggle'
      sx={{
        display: 'grid',
        width: '216px',
        height: '32px',
        color: 'rgba(249, 249, 249, 1)',
        backgroundColor: 'rgba(249, 249, 249, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(231, 231, 231, 1)',
        borderRadius: '7px',
        gridAutoFlow: 'column',
        justifyContent: 'space-between',
        paddingLeft: '2px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '2px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
