import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Lessons() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '17px',
          height: '13.6px',
          borderColor: 'rgba(215, 215, 215, 1)',
          borderWidth: '1px',
        }}
        viewBox='0 0 17 13.60009765625'
      />
      <LessonsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Lessons'
      sx={{
        display: 'grid',
        width: '95px',
        height: '15px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '1px',
        paddingRight: '1px',
      }}
    >
      {children}
    </Box>
  )
}

const LessonsText = () => {
  return (
    <UsewebText
      text={'6 lessons'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '15px',
        textAlign: 'left',
      }}
    />
  )
}
