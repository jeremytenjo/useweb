import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Navigation() {
  return (
    <Wrapper>
      <HomeText />
      <PagesText />
      <Home2Text2 />
      <LandingsText />
      <DocsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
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
    </UsewebBox>
  )
}

const HomeText = () => {
  return (
    <UsewebText
      text={`Home`}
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

const PagesText = () => {
  return (
    <UsewebText
      text={`About`}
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
      text={`Student Games`}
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

const LandingsText = () => {
  return (
    <UsewebText
      text={`Pricing`}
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

const DocsText = () => {
  return (
    <UsewebText
      text={`Support`}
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
