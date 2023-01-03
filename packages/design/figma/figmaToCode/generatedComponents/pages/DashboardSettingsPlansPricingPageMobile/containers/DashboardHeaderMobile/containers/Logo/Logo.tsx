import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Logo() {
  return (
    <Wrapper>
      <Logo0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '145px',
        height: '34.34px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Logo0 = () => {
  return (
    <UsewebBox
      data-id='Logo0'
      sx={{
        '& img': { width: '145px', height: '34.34px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1673827200&Signature=BTEjzyBpqTB0-UhUQWDWVwoJ7nqFAAUTon2kRFvLo-1nxmEFkqG5l0gkBXF7f3hx9ciE33LucXO67corEbAsyxmyN3sgbZ~2DnILbF4zfXDYuGz0~FDS02YKpspoPJI0CyzgC6~5RNqMj1nlOyUq0HZ9Vw3PdBdB0-NZKcBrnlbyqFCIUv6RgQXAnL9v3tQkV6Morj5yMrGmE1TZ~jYHHdqr-2a30kf1afYPLTtMsKxdmR3yHPdlHkyCpHIiKQuTGfkv63P1rf21Tq6U-ZrSUEWuh3nHF6m-rxWZqZaqmn-3O40bQab9H9jIW~orKmlv45HWdnXZYta6b-bNKooiEg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={145}
        height={34.34}
        alt='Logo0'
        unoptimized
      />
    </UsewebBox>
  )
}
