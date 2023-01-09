import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './containers/Info/Info'

export type AboutHeroProps = any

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
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1674432000&Signature=FYYaLymUz19TPvE2~vhBATN8Dck8H83CC4jCGL8RwCRglN1x-mYD2Wau46p-ucHZ6Fp7vr6YPAG9Lk8pGC8BNn1APn6vUEQqaJAn3Q2gAYvDp8w5drL9zBsLNCCR2gN~cnegfqn5GFcfaO5RzNR5kN30zKQF8BWWmqI1Y88TimKMqUE3yDD049UBpEQ~yr9NwFjZDo6PzgOrwO2jt58SO2ifUHuthAmhmpnMIXOckPDiWgy69L~bxCbK6vmOI3uJd3Bo0Plfigr--cCmSZi1ltM9M1~nnwhaZ~taMJ0UN7SBTDoKsQgTHFF0TqL58tKV4HcT8n2mxcpCWLHFWjNEIA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
