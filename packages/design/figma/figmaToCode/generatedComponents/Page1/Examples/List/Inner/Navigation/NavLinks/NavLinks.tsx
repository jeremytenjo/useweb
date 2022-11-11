import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function NavLinks() {
  return (
    <Wrapper>
      <HomeText />
      <PagesText />
      <StudeText />
      <LandingsText />
      <DocsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NavLinks'
      sx={{
        display: 'grid',
        width: '387px',
        height: '19px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        justifyContent: 'center',
        alignItems: 'end',
      }}
    >
      {children}
    </Box>
  )
}

const HomeText = () => {
  return (
    <UsewebText
      text={'Home'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        textAlign: 'TOP',
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
      }}
    />
  )
}

const PagesText = () => {
  return (
    <UsewebText
      text={'About'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        textAlign: 'TOP',
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
      }}
    />
  )
}

const StudeText = () => {
  return (
    <UsewebText
      text={'Student Games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        textAlign: 'TOP',
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
      }}
    />
  )
}

const LandingsText = () => {
  return (
    <UsewebText
      text={'Pricing'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        textAlign: 'TOP',
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
      }}
    />
  )
}

const DocsText = () => {
  return (
    <UsewebText
      text={'Support'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        textAlign: 'TOP',
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
      }}
    />
  )
}
