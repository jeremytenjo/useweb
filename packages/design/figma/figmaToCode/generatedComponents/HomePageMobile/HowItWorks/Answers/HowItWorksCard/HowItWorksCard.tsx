import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

export default function HowItWorksCard() {
  return (
    <Wrapper>
      <Rectangle702 />
      <PlayText />
      <Rectangle703 />
      <PlayAnEngagingGameToText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='HowItWorksCard'
      sx={{
        display: 'grid',
        width: '242.28px',
        height: '311.74px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle702 = () => {
  return (
    <Box
      data-id='Rectangle702'
      sx={{
        width: '241.28px',
        height: '311.74px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '12.469442367553711px',
      }}
    >
      Rectangle702
    </Box>
  )
}
const PlayText = () => {
  return (
    <UsewebText
      text={'Grow'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 14.96333122253418,
        fontFamily: 'Poppins',
        lineHeight: '20.5745792388916px',
        textAlign: 'center',
      }}
    />
  )
}

const Rectangle703 = () => {
  return (
    <Box
      data-id='Rectangle703'
      sx={{
        '& img': {
          width: '191.41px',
          height: '160.86px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '4.987776756286621px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/cef1/cf92/6ef163b45c96b14dcb31c9e8718fbbd7?Expires=1669593600&Signature=Lj26DmSyV2Sbdv-mivLoV~nZRQ6-bw-0ktAgcImoMKojWexYj8SiBsHtcOBmh4uyenWvDEglSPmdssgND-CbAucdyYq-IRjG0IMpJvgMDER~vGBulOdwb5-g~r6jliJIC~5NcH1ls-mruIwHGEh8mTkrmA25U9S0asNYT2rr3fuXURDqGiS4B3UNfuj4Mx2GwebzNJFnPrfGOQvaqEVWctLXyJx5zTnfAJtZ37FCzYRv9JRzB43zXNI4XoWXAFqlbSLlsG80-m4m6oPzILKkc--L9nRPRARX5ld1UJUvHh66s4DhFhzHV5BR4A-xp0rZSMAbqWBtg2lxGua7eBdwOQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={191.41}
        height={160.86}
        alt='Rectangle703'
        unoptimized
      />
    </Box>
  )
}

const PlayAnEngagingGameToText = () => {
  return (
    <UsewebText
      text={'Learn how to advertise and market your game to get players!'}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 11.222497940063477,
        fontFamily: 'Poppins',
        lineHeight: '20.5745792388916px',
        textAlign: 'center',
      }}
    />
  )
}
