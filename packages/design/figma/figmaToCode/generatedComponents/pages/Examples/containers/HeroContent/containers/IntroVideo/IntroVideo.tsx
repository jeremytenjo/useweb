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
        position: 'relative',
        overflow: 'hidden',
        width: '592px',
        height: '444.5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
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
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1673222400&Signature=Qxv4cimJnH9TzSOhabYleqMTYwP6DQwUm7ypxWlyUUyGDnRUPw~HjaKOvU5Mi0fea1HNG96VScgApkI-49MfLHXJU-OeeZYmCqiiaITZ0UI5r4jcq8gXr5ZepF1Zo0FKJgrauGEWATyQFGtm1iqIWOal8j2CqnsEhcJ2yhStqlEEgmWkWVeodqiopf~VPMEnx3TW2pvg19UelP2vYloSitulazDw~L3EosU2K4WlimHH5PVOZ-LjYWnWE2SVbtmEX72Myx6Yv3xF2oP~IXoYjx9G18mLwSmpo~gB-WGS1ERpe-5PzPGlsZEAorBYPYwyBf-36GqwXZwLSin~kCXk8w__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </UsewebBox>
  )
}
