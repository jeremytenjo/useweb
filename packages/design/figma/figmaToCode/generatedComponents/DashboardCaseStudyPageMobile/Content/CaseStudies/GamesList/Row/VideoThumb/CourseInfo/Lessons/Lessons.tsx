import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Lessons() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '16px',
          height: '12.8px',
          borderColor: 'rgba(215, 215, 215, 1)',
          borderWidth: '0.9411764144897461px',
        }}
        viewBox='0 0 16 12.80078125'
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
        width: '89.29px',
        height: '15px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '9.411764144897461px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '0.9411764144897461px',
        paddingRight: '0.9411764144897461px',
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
        fontSize: 13.176469802856445,
        fontFamily: 'Poppins',
        lineHeight: '14.117646217346191px',
        textAlign: 'left',
      }}
    />
  )
}
