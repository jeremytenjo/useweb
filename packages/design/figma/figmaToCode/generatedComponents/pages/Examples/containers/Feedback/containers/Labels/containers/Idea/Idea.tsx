import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Center from './containers/Center/Center'

export type IdeaProps = any

export default function Idea() {
  return (
    <Wrapper>
      <Center />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Idea'
      sx={{
        display: 'grid',
        width: '90px',
        height: '110px',
        color: 'rgba(247, 250, 252, 1)',
        backgroundColor: 'rgba(247, 250, 252, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '31px',
        paddingRight: '31px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
