import React from 'react'
import UsewebLink from '@useweb/ui/Link'
import UsewebText from '@useweb/ui/Text'

import PlaceOrderIcon from './containers/PlaceOrderIcon/PlaceOrderIcon'

export default function CreatorDeliverYoutubeVideoLink() {
  return (
    <Wrapper>
      <PlaceOrderIcon />
      <SendYouTubeVideoUrlText />
      <Mar_31_2_03PmText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='CreatorDeliverYoutubeVideoLink'
      sx={{}}
      href='/creator deliver youtube video '
    >
      {children}
    </UsewebLink>
  )
}

const SendYouTubeVideoUrlText = () => {
  return <UsewebText text={`Send YouTube video url`} sx={{}} />
}

const Mar_31_2_03PmText = () => {
  return <UsewebText text={`Mar 31, 2:03 pm`} sx={{}} />
}
