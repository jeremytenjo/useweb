import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import CategoriesNavLinks from './containers/CategoriesNavLinks/CategoriesNavLinks'
import AboutNavLinks from './containers/AboutNavLinks/AboutNavLinks'
import SupportNavLinks from './containers/SupportNavLinks/SupportNavLinks'
import CommunityNavLinks from './containers/CommunityNavLinks/CommunityNavLinks'

export default function NavLinks() {
  return (
    <Wrapper>
      <CategoriesNavLinks />
      <AboutNavLinks />
      <SupportNavLinks />
      <CommunityNavLinks />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='NavLinks'
      sx={{
        display: 'grid',
        width: '781px',
        height: '306.39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '90px',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
      href='/nav s'
    >
      {children}
    </UsewebLink>
  )
}
