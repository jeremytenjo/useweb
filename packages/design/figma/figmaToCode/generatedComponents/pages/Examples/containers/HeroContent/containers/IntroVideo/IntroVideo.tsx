import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButtonVideoIcon from '../../../../../../icons/PlayButtonVideo/PlayButtonVideo'

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <PlayButtonVideoIcon sx={{}} viewBox='0 0 68 68' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='IntroVideo' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Videoplacholder = () => {
  return (
    <UsewebBox
      data-id='Videoplacholder'
      sx={{
        '& img': {},
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1673827200&Signature=ZPl7ZNwLUHM47vjhJWX~CNHNjBanevxf040OEq3moHj0aoW0K3IVxUS-ywpY8pFbEvbWY-4~yJ3J2RrCjQAtLoq-OV3KRHGZ8aMWRW7Sa8w52W3X9OzGq8TB75ulAZ95Sj1Ge90EpJuAg66F4pwf36K4R9XD8-KlGG5gZm8mm5sIATEdmF3X4zv5SrG5bt3YSuJwJy4SbAuQX0yVemky4IOYAxdT~ckn-O~DG6aOTWHLYiEbSQPM3xaqV4ArBW-csDzZZ8T7pHkB8q27W7JkeZ9iWHppUvWsD-RxaGS2Fsqg8~MeTeNRY37n6qYSpFxZ~9smwUy3CtPd3Hn5KDFFfw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={undefined}
        height={undefined}
        alt='Videoplacholder'
        unoptimized
      />
    </UsewebBox>
  )
}
