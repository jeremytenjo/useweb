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
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1673222400&Signature=IgcoE-yft~hq0YjPCzkopuWYRJAnVpWKGHQxHPWn1DzizLIYifvmAoVkyZ0yIbifo0p2-QXbeI5mGoipO8R-9hsK-h4YONljb7b4RrUNE8mcvhnrs~kkZ5COCJya-LdzJii8fzh7m~ycElkCQMglF6zaaE6M~oL2uMajrkkAI2o20KnHIL06TT6BP~A2eH1yaJMThC54rzQzvZAvHiTEnotd7eDM5C~cHdlt~2dr2fkaOBdGkXpqRESVCSTWZVxTBA-8G54NDMeVRU3~6Ka0FeqndM2cp3atESxsMY7b5DYgGtY2QfL3vUttBailpw~Qd-yqqIYG01zwi7GXZ8quhg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
