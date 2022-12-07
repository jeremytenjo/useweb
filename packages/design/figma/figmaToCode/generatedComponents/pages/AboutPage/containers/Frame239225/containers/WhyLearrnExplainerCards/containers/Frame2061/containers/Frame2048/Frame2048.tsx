import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame2048() {
  return (
    <Wrapper>
      <Rectangle703 />
      <LearnText />
      <PlayAnEngagingGameToText />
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
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1671408000&Signature=dQVesQaQis6wQiFdLA50GrPVs3WtDalyQktFOoYpPSSz1bCSUrcsCHvLZSjmG8LJropq5xteXJeY4Ty2gKP76iO6Iby67HMZ9NALzT3YusvySKIPPcFX2uhqlZ9i7y5l8uyHVTrcFjG01RpWYqY-h3TWaRWyD2InZ6yENfUZUSKSbKSoz9oea5tIoa3n7Q00BTsKFJvEdbuHyojR2Bc3PRN7JXo2mrrLb5vOecN8O3-T3kaOiZ2ZAw3u8Ab25gOHIMAXZ2Rzwm6PZGE-4dUNeZSnSP0FafYQOu5QtlRPsjuTMOoCPvH8qss7OEy8WIPLuwNe333q2t34EoAnHO9PvQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={274.93}
        height={231.04}
        alt='Rectangle703'
        unoptimized
      />
    </Box>
  )
}

const LearnText = () => {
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

const PlayAnEngagingGameToText = () => {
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
