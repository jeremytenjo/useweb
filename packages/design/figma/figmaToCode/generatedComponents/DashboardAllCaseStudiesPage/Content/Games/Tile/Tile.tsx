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
        width: '247px',
        height: '60px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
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
        fontSize: 33,
        fontFamily: 'Poppins',
        lineHeight: '30px',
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
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}
