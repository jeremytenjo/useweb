import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Navigation from './containers/Navigation/Navigation'

export default function Inner() {
  return (
    <Wrapper>
      <Logo />
      <Navigation />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Inner'
      sx={{
        display: 'grid',
        width: '1440px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '120px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '120px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Logo = () => {
  return (
    <UsewebBox
      data-id='Logo'
      sx={{
        '& img': { width: '196px', height: '47px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1673827200&Signature=BTEjzyBpqTB0-UhUQWDWVwoJ7nqFAAUTon2kRFvLo-1nxmEFkqG5l0gkBXF7f3hx9ciE33LucXO67corEbAsyxmyN3sgbZ~2DnILbF4zfXDYuGz0~FDS02YKpspoPJI0CyzgC6~5RNqMj1nlOyUq0HZ9Vw3PdBdB0-NZKcBrnlbyqFCIUv6RgQXAnL9v3tQkV6Morj5yMrGmE1TZ~jYHHdqr-2a30kf1afYPLTtMsKxdmR3yHPdlHkyCpHIiKQuTGfkv63P1rf21Tq6U-ZrSUEWuh3nHF6m-rxWZqZaqmn-3O40bQab9H9jIW~orKmlv45HWdnXZYta6b-bNKooiEg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={196}
        height={47}
        alt='Logo'
        unoptimized
      />
    </UsewebBox>
  )
}
