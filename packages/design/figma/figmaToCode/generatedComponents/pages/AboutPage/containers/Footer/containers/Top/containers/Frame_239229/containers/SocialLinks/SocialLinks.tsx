import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import FacebookIcon from '../../../../../../../../../../icons/Facebook/Facebook'
import TwitterIcon from '../../../../../../../../../../icons/Twitter/Twitter'
import InstagramIcon from '../../../../../../../../../../icons/Instagram/Instagram'
import DiscordIcon from '../../../../../../../../../../icons/Discord/Discord'

export default function SocialLinks() {
  return (
    <Wrapper>
      <FacebookIcon sx={{}} viewBox='0 0 27 27' />
      <TwitterIcon sx={{}} viewBox='0 0 27 27' />
      <InstagramIcon sx={{}} viewBox='0 0 27 27' />
      <DiscordIcon sx={{}} viewBox='0 0 27 30.85711669921875' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink data-id='SocialLinks' sx={{}} href='/social s'>
      {children}
    </UsewebLink>
  )
}
