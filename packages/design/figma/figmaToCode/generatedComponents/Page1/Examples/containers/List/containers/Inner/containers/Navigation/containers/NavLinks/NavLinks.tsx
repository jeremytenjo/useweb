import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function NavLinks() {
  return (
    <Wrapper>
      <HomeText0 />
      <PagesText1 />
      <StudeText2 />
      <LandingsText3 />
      <DocsText4 />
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
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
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
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
        textAlign: 'center',
      }}
    />
  )
}

const StudeText2 = () => {
  return (
    <UsewebText
      text={'Student Games'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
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
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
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
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
        textAlign: 'center',
      }}
    />
  )
}
