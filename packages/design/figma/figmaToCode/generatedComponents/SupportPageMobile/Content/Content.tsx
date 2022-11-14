import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import KeepInTouch from './KeepInTouch/KeepInTouch'
import KeepInTouch2 from './KeepInTouch/KeepInTouch'
import Content4 from './Content/Content'

export default function Content() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <KeepInTouch />
      <KeepInTouch2 />
      <Frame239206 />
      <Content4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '361px',
        height: '1770.14px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '44.322845458984375px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '19.69904136657715px',
        paddingRight: '19.69904136657715px',
        paddingTop: '49.24760437011719px',
        paddingBottom: '49.24760437011719px',
      }}
    >
      {children}
    </Box>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={'Support'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '33.59760284423828px',
        textAlign: 'center',
      }}
    />
  )
}
