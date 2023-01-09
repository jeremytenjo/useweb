import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Content from './containers/Content/Content'

export type CreatorThumbProps = any

export default function CreatorThumb() {
  return (
    <Wrapper>
      <Header />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CreatorThumb'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '204px',
        height: '270px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'rgba(221, 226, 235, 1)',
        borderRadius: '14px',
        gridAutoFlow: 'row',
        gridGap: '12px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
