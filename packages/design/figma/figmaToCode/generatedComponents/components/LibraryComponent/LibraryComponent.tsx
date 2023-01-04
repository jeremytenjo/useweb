import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LibaryCompoentInnerChild from './containers/LibaryCompoentInnerChild/LibaryCompoentInnerChild'

export default function LibraryComponent() {
  return (
    <Wrapper>
      <LibraryComponent0Text />
      <LibaryCompoentInnerChild />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='LibraryComponent'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '138px',
        height: '158px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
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

const LibraryComponent0Text = () => {
  return (
    <UsewebText
      text={`Library Component`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
