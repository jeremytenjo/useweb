import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import TwitterIcon from '../../../../../../../../../../icons/Twitter/Twitter'

export default function SocialLinks() {
  return (
    <Wrapper>
      <TwitterIcon
        sx={{ width: '20px', height: '16.25px', color: 'rgba(116, 118, 126, 1)' }}
        viewBox='0 0 20 16.25'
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
        width: '22px',
        height: '20.25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '28px',
        paddingLeft: '2px',
        paddingTop: '2px',
        paddingBottom: '2px',
      }}
      href='/social s'
    >
      {children}
    </UsewebLink>
  )
}
