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
    <Box data-id='HowItWorksCard' sx={{ backgroundColor: 'rgba(0, 0, 0, 0)' }}>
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
      text={'Play'}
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
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1669593600&Signature=RRhPVviZ5HCLtdUh-J4jwREwQ7aYP2pwAO7lxSzVdsN1l5gYIIwlzIxvgaWQrvSjyQ9uJkeg35mpLwUrnMWuWuQJzYYh9CtVQUsBUlm6wqJHW-jzhOi64QfDpiWQdYzzOhjog2reUBATlMm6xtxQT3JkZAudRzan5so0KU4WFSxEpuI9wA338nkzmaakpsRdEng8IdGnHWdVDV4ygDLfvyJ0R1OUY9KzJg7fGOjT8ArrwpBn9BfdQr~sGslyhtHeZDxHigl4ijfqzshrUjILQMueR2KNrrnqzxx24Zw4TYfiYu2VsluisA8miY5JSc-IE1DRJjIqa5~~9hR7G7cA2Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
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
      text={'Play an engaging gameto get you excited to create!'}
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
