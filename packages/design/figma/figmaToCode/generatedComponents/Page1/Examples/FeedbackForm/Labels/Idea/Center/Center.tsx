import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconIdeaIcon from './IconIdea/IconIdea'

export default function Center() {
  return (
    <Wrapper>
      <IconIdeaIcon
        sx={{ width: '100%', height: '46.58px' }}
        viewBox='0 0 28 46.577392578125'
      />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Center'
      sx={{
        display: 'grid',
        width: '100%',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8px',
      }}
    >
      {children}
    </Box>
  )
}

const TitleText = () => {
  return (
    <UsewebText
      text={'Idea'}
      sx={{
        width: '100%',
        color: 'rgba(74, 85, 104, 1)',
        fontWeight: 600,
        fontSize: 14,
        textAlign: 'center',
        fontFamily: 'Roboto',
        lineHeight: '14px',
      }}
    />
  )
}
