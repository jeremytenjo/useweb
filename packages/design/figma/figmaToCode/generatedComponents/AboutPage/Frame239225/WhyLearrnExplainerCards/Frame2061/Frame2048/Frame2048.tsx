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
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1668988800&Signature=EuvUvFZtIWyoVGAtjcZPyozdC7InkBnwO0I1OQ4RkdrC~j272u1NyGSCMUm~4s9D-pFw~ufT72ADjSINWiRdCYmzvXEdbUmJR7YVZ6KZoJaDutM0oLgnSnhe~~DCW2EjQD3kWGlSzOzGr3tYOrpFypV6QFlDqSFf1sPxoyGrwnXjyLAgFOB4W6ZFk6MitYwyAaD5MWbmuIvwFV-mdtqks0KqPu8Huqna7Xy6ZjcSJ~KYr0Z~iBhF-LsF8VDAMgC9yZE2pAIrlaudAPvvcYwd8iIl9qH~7b3YqJXi0qhySYxhAmDlHPtAyz7MO5HiF~5X4SUhuIdZNChgiMxTvB5SbA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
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
