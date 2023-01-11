import React from 'react'
import Link from '@useweb/ui/Link'
import Text from '@useweb/ui/Text'

import PlaceOrderIcon from './containers/PlaceOrderIcon/PlaceOrderIcon'

export type CreatorDeliverYoutubeVideoLinkProps = any

export default function CreatorDeliverYoutubeVideoLink() {
  return (
    <Wrapper>
      <PlaceOrderIcon />

      <Text
        text={`Send YouTube video url`}
        sx={{
          color: 'rgba(94, 94, 94, 1)',
          fontWeight: 700,
          fontSize: 16,
          lineHeight: '19.363636016845703px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Mar 31, 2:03 pm`}
        sx={{
          color: 'rgba(94, 94, 94, 1)',
          fontWeight: 400,
          fontSize: 14,
          lineHeight: '16.94318199157715px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Link
      data-id='CreatorDeliverYoutubeVideoLink'
      sx={{
        display: 'grid',
        width: '362px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
      }}
      href='/creator deliver youtube video '
    >
      {children}
    </Link>
  )
}
