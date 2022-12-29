import React from 'react'
import UsewebLink from '@useweb/ui/Link'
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
    <UsewebLink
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
      href='/nav s'
    >
      {children}
    </UsewebLink>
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
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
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
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
        textAlign: 'center',
      }}
    />
  )
}

const StudeText = () => {
  return (
    <UsewebText
      text={`Student Games`}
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

const LandingsText = () => {
  return (
    <UsewebText
      text={`Pricing`}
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

const DocsText = () => {
  return (
    <UsewebText
      text={`Support`}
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
