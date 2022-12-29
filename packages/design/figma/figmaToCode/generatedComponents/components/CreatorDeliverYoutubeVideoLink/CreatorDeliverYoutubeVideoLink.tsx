import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebLink from '@useweb/ui/Link'

import PlaceOrderIcon from './containers/PlaceOrderIcon/PlaceOrderIcon'

export default function CreatorDeliverYoutubeVideoLink() {
  return (
    <Wrapper>
      <PlaceOrderIcon />
      <SendYouTubeVideoLinkText />
      <Mar_31_2_03PmText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CreatorDeliverYoutubeVideoLink'
      sx={{
        display: 'grid',
        width: '369px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const SendYouTubeVideoLinkText = () => {
  return (
    <UsewebLink href={'/sendyoutubevideo'}>
      <UsewebText
        text={`Send YouTube video link`}
        sx={{
          color: 'rgba(94, 94, 94, 1)',
          fontWeight: 700,
          fontSize: 16,
          fontFamily: 'Inter',
          lineHeight: '19.363636016845703px',
          textAlign: 'center',
        }}
      />
    </UsewebLink>
  )
}

const Mar_31_2_03PmText = () => {
  return (
    <UsewebText
      text={`Mar 31, 2:03 pm`}
      sx={{
        color: 'rgba(94, 94, 94, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '16.94318199157715px',
        textAlign: 'center',
      }}
    />
  )
}
