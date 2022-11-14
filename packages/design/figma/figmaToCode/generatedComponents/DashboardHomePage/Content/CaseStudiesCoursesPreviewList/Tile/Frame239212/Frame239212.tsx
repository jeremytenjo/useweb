import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239212() {
  return (
    <Wrapper>
      <CaseStudiesText />
      <ViewAllText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239212'
      sx={{
        display: 'grid',
        width: '186px',
        height: '27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'end',
        alignContent: 'end',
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
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '27px',
        textAlign: 'left',
      }}
    />
  )
}

const ViewAllText = () => {
  return (
    <UsewebText
      text={'View all'}
      sx={{
        color: 'rgba(154, 252, 205, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
