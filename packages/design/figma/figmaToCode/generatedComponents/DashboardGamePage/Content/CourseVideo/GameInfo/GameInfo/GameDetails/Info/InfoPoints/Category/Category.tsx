import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import List from './List/List'

export default function Category() {
  return (
    <Wrapper>
      <DifficultyText />
      <List />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Category'
      sx={{
        display: 'grid',
        width: '73px',
        height: '54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </Box>
  )
}

const DifficultyText = () => {
  return (
    <UsewebText
      text={'Difficulty'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
