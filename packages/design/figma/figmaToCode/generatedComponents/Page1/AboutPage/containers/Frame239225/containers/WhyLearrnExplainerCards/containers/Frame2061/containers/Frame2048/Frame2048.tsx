import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame2048() {
  return (
    <Wrapper>
      <Rectangle703 />
      <LearnText1 />
      <PlayAnEngagingGameToText2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame2048'
      sx={{
        display: 'grid',
        width: '347.93px',
        height: '429.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '36px',
        paddingBottom: '36px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle703 = () => {
  return (
    <Box
      data-id='Rectangle703'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1669593600&Signature=RRhPVviZ5HCLtdUh-J4jwREwQ7aYP2pwAO7lxSzVdsN1l5gYIIwlzIxvgaWQrvSjyQ9uJkeg35mpLwUrnMWuWuQJzYYh9CtVQUsBUlm6wqJHW-jzhOi64QfDpiWQdYzzOhjog2reUBATlMm6xtxQT3JkZAudRzan5so0KU4WFSxEpuI9wA338nkzmaakpsRdEng8IdGnHWdVDV4ygDLfvyJ0R1OUY9KzJg7fGOjT8ArrwpBn9BfdQr~sGslyhtHeZDxHigl4ijfqzshrUjILQMueR2KNrrnqzxx24Zw4TYfiYu2VsluisA8miY5JSc-IE1DRJjIqa5~~9hR7G7cA2Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={274.93}
        height={231.04}
        alt='Rectangle703'
        unoptimized
      />
    </Box>
  )
}

const LearnText1 = () => {
  return (
    <UsewebText
      text={'Learn'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const PlayAnEngagingGameToText2 = () => {
  return (
    <UsewebText
      text={'Play an engaging gameto get you excited to create!'}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
