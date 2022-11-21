import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame2049() {
  return (
    <Wrapper>
      <Rectangle707 />
      <CreateText />
      <LearnHowToBuildAndCoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame2049'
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

const Rectangle707 = () => {
  return (
    <Box
      data-id='Rectangle707'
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
        src='https://s3-alpha-sig.figma.com/img/ec60/7dec/74d9c75e16fd3c16cae344729472c266?Expires=1670198400&Signature=ZB5i~Cv1bjKUhAa5U6cGceBgUQ1PPl9EkXWlq6N74d3lmI-XIg-ZrSUHPcnVkCo4P9UzxQGiRA~XynKPZIJoG0V0gENaAj01bcRLna1RKOhqH1Hu6w8xsT6JfcrcGtgDTPW3UPHvtbCnIXur14zWuFRpT1ckrvnSJnJFiAZ1Pv5RlSMOIkMTpz2~EjY3nlKXZAyDTtfWURx3kZcT6Lc1~D5-29h1K9772gmTTfZ4M1~OCOKZQgIHSKcgSt50X-M5eNSR7hnjxp4JeQnnqrBPtoucBmB5lpizWib96DQhWp5dOcBnqwaquQFhvJBPAIPv6m3iU2hQMn3Dq~6wLQMoVA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={274.93}
        height={231.04}
        alt='Rectangle707'
        unoptimized
      />
    </Box>
  )
}

const CreateText = () => {
  return (
    <UsewebText
      text={'Create'}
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

const LearnHowToBuildAndCoText = () => {
  return (
    <UsewebText
      text={'Learn how to build and code the game.'}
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
