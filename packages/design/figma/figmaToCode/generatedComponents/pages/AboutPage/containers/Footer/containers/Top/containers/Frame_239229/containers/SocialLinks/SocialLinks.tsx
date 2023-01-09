import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import FacebookIcon from '../../../../../../../../../../icons/Facebook/Facebook'
import TwitterIcon from '../../../../../../../../../../icons/Twitter/Twitter'
import InstagramIcon from '../../../../../../../../../../icons/Instagram/Instagram'
import DiscordIcon from '../../../../../../../../../../icons/Discord/Discord'

export type SocialLinksProps = any

export default function SocialLinks() {
  return (
    <Wrapper>
      <FacebookIcon
        sx={{ width: '27px', height: '27px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 27 27'
      />
      <TwitterIcon
        sx={{ width: '27px', height: '27px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 27 27'
      />
      <InstagramIcon
        sx={{ width: '27px', height: '27px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 27 27'
      />
      <DiscordIcon
        sx={{ width: '27px', height: '30.86px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 27 30.85711669921875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='SocialLinks'
      sx={{
        display: 'grid',
        width: '141px',
        height: '30.86px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '11px',
      }}
      href='/social s'
    >
      {children}
    </UsewebLink>
  )
}
