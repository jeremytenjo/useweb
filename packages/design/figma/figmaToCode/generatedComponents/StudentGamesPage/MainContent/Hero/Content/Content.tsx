import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Content() {
  return (
    <Wrapper>
      <DiscoverMillionCouText />
      <EhyaClassIsASoftText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '1237px',
        height: '262px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '56px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const DiscoverMillionCouText = () => {
  return (
    <UsewebText
      text={'Be one of 9012091212 StudentsWho Have Successfully Launched A Game'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 300,
        fontSize: 56,
        fontFamily: 'Inter',
        lineHeight: '68px',
        textAlign: 'center',
      }}
    />
  )
}

const EhyaClassIsASoftText = () => {
  return (
    <UsewebText
      text={
        'Our students everything A-B about how to build, script, and market games! Here you can submit a game youve created after finishing one of our courses!'
      }
      sx={{
        color: 'rgba(242, 242, 242, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '27.200000762939453px',
        textAlign: 'center',
      }}
    />
  )
}
