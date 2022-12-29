import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Logo() {
  return (
    <Wrapper>
      <Splitbrickacademynew_2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '202px',
        height: '48px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Splitbrickacademynew_2 = () => {
  return (
    <UsewebBox
      data-id='Splitbrickacademynew_2'
      sx={{
        '& img': { width: '202px', height: '48px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1673222400&Signature=XzlcwR21EMH8Qc0WUlp6-qeqqIdiiOPh7RHAQCnnAaYAPZaYKZsooazGUN~028n8GekR4aJR7~FkHKDM6~PBKQxHdwKrTXplcLisbzlo9tyZLKc5Yv2gX5uydCMmDD16msLVhUb7wYM9npBzmlCcU8KI8J8kQ1wKU9lmKvP~OlA7Rj8eQwstgAPUtimYS9qfzEW0ueU0yJWcCxaENsXnd4L5Hxr9I~StTBhbtMEqytTFdf82RwvUq92cx4LwdKx1C0LpnVCzrZNe75-wg62uvKthDI-sIQbDR2~zmUxN5sdpAGjQlgitii-d7zYCmYWHt5BSLKytBN97CnG~xQCKrQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={202}
        height={48}
        alt='Splitbrickacademynew_2'
        unoptimized
      />
    </UsewebBox>
  )
}
