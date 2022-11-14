import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Tile() {
  return (
    <Wrapper>
      <CaseStudiesText />
      <LearnFromSuccessfulCText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Tile'
      sx={{
        display: 'grid',
        width: '216px',
        height: '49px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}

const CaseStudiesText = () => {
  return (
    <UsewebText
      text={'Case Studies'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 22,
        fontFamily: 'Poppins',
        lineHeight: '33px',
        textAlign: 'left',
      }}
    />
  )
}

const LearnFromSuccessfulCText = () => {
  return (
    <UsewebText
      text={'Learn from successful creators'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}
