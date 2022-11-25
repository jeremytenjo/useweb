import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Dot2 from './containers/Dot2/Dot2'

export default function Label() {
  return (
    <Wrapper>
      <Dot2 />
      <InProgressText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Label'
      sx={{
        display: 'grid',
        width: '87px',
        height: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '2px',
        paddingRight: '4px',
      }}
    >
      {children}
    </Box>
  )
}

const InProgressText = () => {
  return (
    <UsewebText
      text={'In Progress'}
      sx={{
        color: 'rgba(138, 140, 217, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '18px',
        textAlign: 'left',
      }}
    />
  )
}
