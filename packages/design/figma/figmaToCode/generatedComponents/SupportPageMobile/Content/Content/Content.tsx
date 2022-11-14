import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Questions from './Questions/Questions'

export default function Content() {
  return (
    <Wrapper>
      <FrequentlyAskedQuestText />
      <Questions />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '323px',
        height: '645px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const FrequentlyAskedQuestText = () => {
  return (
    <UsewebText
      text={'Frequently Asked Questions.'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 500,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '40.5px',
        textAlign: 'center',
      }}
    />
  )
}
