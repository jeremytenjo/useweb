import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LibaryCompoentInnerChild from './containers/LibaryCompoentInnerChild/LibaryCompoentInnerChild'

export type LibraryComponentProps = any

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
        width: '244px',
        height: '134px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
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
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
