import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239203() {
  return (
    <Wrapper>
      <NameText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239203'
      sx={{
        display: 'grid',
        width: '100%',
        height: '95.94px',
        borderColor: 'rgba(215, 215, 215, 1)',
        borderWidth: '0.4214073121547699px',
        borderRadius: '3.371258497238159px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '-64.896728515625px',
        paddingLeft: '8.428146362304688px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '8.428146362304688px',
      }}
    >
      {children}
    </Box>
  )
}

const NameText = () => {
  return (
    <UsewebText
      text={'Message...'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 13.229999542236328,
        fontFamily: 'Poppins',
        lineHeight: '19.844999313354492px',
        textAlign: 'left',
      }}
    />
  )
}
