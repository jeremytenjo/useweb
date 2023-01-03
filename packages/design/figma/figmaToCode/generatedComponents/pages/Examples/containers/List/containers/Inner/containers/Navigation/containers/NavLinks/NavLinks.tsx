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
    <UsewebLink data-id='NavLinks' sx={{}} href='/nav s'>
      {children}
    </UsewebLink>
  )
}

const HomeText = () => {
  return <UsewebText text={`Home`} sx={{}} />
}

const PagesText = () => {
  return <UsewebText text={`About`} sx={{}} />
}

const StudeText = () => {
  return <UsewebText text={`Student Games`} sx={{}} />
}

const LandingsText = () => {
  return <UsewebText text={`Pricing`} sx={{}} />
}

const DocsText = () => {
  return <UsewebText text={`Support`} sx={{}} />
}
