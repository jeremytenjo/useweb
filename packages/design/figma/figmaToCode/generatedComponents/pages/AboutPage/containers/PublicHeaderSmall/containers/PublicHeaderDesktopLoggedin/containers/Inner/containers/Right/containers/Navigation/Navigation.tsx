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
    <UsewebBox data-id='Navigation' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const HomeText = () => {
  return <UsewebText text={`Home`} sx={{}} />
}

const PagesText = () => {
  return <UsewebText text={`About`} sx={{}} />
}

const Home2Text2 = () => {
  return <UsewebText text={`Student Games`} sx={{}} />
}

const LandingsText = () => {
  return <UsewebText text={`Pricing`} sx={{}} />
}

const DocsText = () => {
  return <UsewebText text={`Support`} sx={{}} />
}
