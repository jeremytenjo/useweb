import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Group2060() {
  return (
    <Wrapper>
      <StudentGamesText />
      <Over10000StudentsHavText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group2060'
      sx={{
        display: 'grid',
        width: '661px',
        height: '147px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const StudentGamesText = () => {
  return (
    <UsewebText
      text={'Student Games'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 50,
        fontFamily: 'Poppins',
        lineHeight: '64px',
        textAlign: 'center',
      }}
    />
  )
}

const Over10000StudentsHavText = () => {
  return (
    <UsewebText
      text={
        'Over 10,000 students have completed our course!Below are some top Roblox games made by our students'
      }
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 23,
        fontFamily: 'Poppins',
        lineHeight: '35.5px',
        textAlign: 'center',
      }}
    />
  )
}
