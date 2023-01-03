import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButtonVideoIcon from '../../../../../../icons/PlayButtonVideo/PlayButtonVideo'

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <PlayButtonVideoIcon
        sx={{
          width: '68px',
          height: '68px',
          position: 'absolute',
          left: '262px',
          top: '188px',
        }}
        viewBox='0 0 68 68'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='IntroVideo'
      sx={{
        display: 'grid',
        alignContent: 'start',
        position: 'relative',
        overflow: 'hidden',
        width: '592px',
        height: '444.5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Videoplacholder = () => {
  return (
    <UsewebBox
      data-id='Videoplacholder'
      sx={{
        '& img': { width: '592px', height: '444.5px', borderRadius: '16px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1673827200&Signature=ZPl7ZNwLUHM47vjhJWX~CNHNjBanevxf040OEq3moHj0aoW0K3IVxUS-ywpY8pFbEvbWY-4~yJ3J2RrCjQAtLoq-OV3KRHGZ8aMWRW7Sa8w52W3X9OzGq8TB75ulAZ95Sj1Ge90EpJuAg66F4pwf36K4R9XD8-KlGG5gZm8mm5sIATEdmF3X4zv5SrG5bt3YSuJwJy4SbAuQX0yVemky4IOYAxdT~ckn-O~DG6aOTWHLYiEbSQPM3xaqV4ArBW-csDzZZ8T7pHkB8q27W7JkeZ9iWHppUvWsD-RxaGS2Fsqg8~MeTeNRY37n6qYSpFxZ~9smwUy3CtPd3Hn5KDFFfw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </UsewebBox>
  )
}
