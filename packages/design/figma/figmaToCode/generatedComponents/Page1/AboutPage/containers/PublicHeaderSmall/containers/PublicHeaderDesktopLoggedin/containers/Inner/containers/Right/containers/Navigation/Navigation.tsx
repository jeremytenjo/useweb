import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Navigation() {
  return (
    <Wrapper>
      <HomeText0 />
      <PagesText1 />
      <Home2Text2 />
      <LandingsText3 />
      <DocsText4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Navigation'
      sx={{
        display: 'grid',
        width: '424px',
        height: '24px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const HomeText0 = () => {
  return (
    <UsewebText
      text={'Home'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}

const PagesText1 = () => {
  return (
    <UsewebText
      text={'About'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}

const Home2Text2 = () => {
  return (
    <UsewebText
      text={'Student Games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}

const LandingsText3 = () => {
  return (
    <UsewebText
      text={'Pricing'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}

const DocsText4 = () => {
  return (
    <UsewebText
      text={'Support'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}
