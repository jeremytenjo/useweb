import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './containers/Info/Info'

export default function AboutHero() {
  return (
    <Wrapper>
      <Image />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='AboutHero'
      sx={{
        display: 'grid',
        width: '1306px',
        height: '571px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '46px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Image = () => {
  return (
    <UsewebBox
      data-id='Image'
      sx={{
        '& img': { width: '740px', height: '571px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1673827200&Signature=UaA36FG20wtKJgQFMsOovdWtToov~MulfViEA9xBG7wUTycFUBRFnClNjIxPFo4dbde813QDAz~f6LmHFfNxUXSPrDNhIajJ9gpNQBybZ2PYvYxKKkuLisIQFbWkx0YmaXVtm3BpIqqGESnYIBFKPICuskmCeRCCAYe8ahjhEscOuapVoLWt6~5-qklkl3wAsTVx-TvPwlv08lv-q7m895SY04tb5XwmHiBHnMFaUJ3KElNVm8KToB3cOT9NlhES6qeEtbLtaWGG~BbzJg8GBA7q6HJ26Tm4oQVTfEsaJ5A8W4eFQwT7rO7soRUuTsvz2UF~jO7AE4AMbsoG2k8PXA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
