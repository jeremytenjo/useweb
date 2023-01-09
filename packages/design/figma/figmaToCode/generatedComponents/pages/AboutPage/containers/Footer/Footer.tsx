import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Top from './containers/Top/Top'
import BrickBackground from './containers/BrickBackground/BrickBackground'

export type FooterProps = any

export default function Footer() {
  return (
    <Wrapper>
      <Top />
      <SplitBrickAcademyAllText />
      <BrickBackground />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Footer'
      sx={{
        display: 'grid',
        alignContent: 'start',
        position: 'relative',
        overflow: 'hidden',
        width: '1454px',
        height: '379px',
        background:
          'linear-gradient(0deg, rgba(0, 51, 98, 1) 0%, rgba(0, 47, 118, 1) 100%)',
        borderRadius: '42px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        paddingLeft: '56px',
        paddingRight: '56px',
        paddingTop: '48px',
        paddingBottom: '48px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const SplitBrickAcademyAllText = () => {
  return (
    <UsewebText
      text={`@ 2022 SplitBrick Academy . All rights reserved.`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: '21px',
        textAlign: 'center',
      }}
    />
  )
}
