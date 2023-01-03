import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import FullLogoIcon from '../../../../../../../../../../../../icons/FullLogo/FullLogo'

export default function FullLogoLink() {
  return (
    <Wrapper>
      <FullLogoIcon
        sx={{ width: '120.12px', height: '18.22px', color: 'rgba(37, 191, 99, 1)' }}
        viewBox='0 0 120.11773681640625 18.223876953125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='FullLogoLink'
      sx={{
        display: 'grid',
        width: '120.12px',
        height: '18.22px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
      href='/full logo '
    >
      {children}
    </UsewebLink>
  )
}
