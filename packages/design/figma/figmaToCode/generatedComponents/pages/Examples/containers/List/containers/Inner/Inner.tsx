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
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1673222400&Signature=XzlcwR21EMH8Qc0WUlp6-qeqqIdiiOPh7RHAQCnnAaYAPZaYKZsooazGUN~028n8GekR4aJR7~FkHKDM6~PBKQxHdwKrTXplcLisbzlo9tyZLKc5Yv2gX5uydCMmDD16msLVhUb7wYM9npBzmlCcU8KI8J8kQ1wKU9lmKvP~OlA7Rj8eQwstgAPUtimYS9qfzEW0ueU0yJWcCxaENsXnd4L5Hxr9I~StTBhbtMEqytTFdf82RwvUq92cx4LwdKx1C0LpnVCzrZNe75-wg62uvKthDI-sIQbDR2~zmUxN5sdpAGjQlgitii-d7zYCmYWHt5BSLKytBN97CnG~xQCKrQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={196}
        height={47}
        alt='Logo'
        unoptimized
      />
    </UsewebBox>
  )
}
