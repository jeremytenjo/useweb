import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export type Frame_2048Props = any

export default function Frame_2048() {
  return (
    <Wrapper>
      <Rectangle_703 />
      <LearnText />
      <PlayAnEngagingGameToText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_2048'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '347.93px',
        height: '429.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '36px',
        paddingBottom: '36px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Rectangle_703 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_703'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1674432000&Signature=KEyD~B4NqccTeSkvv9HP-GGSpIFiDZ~4EeJMF-WkLuOL62reDkMWSUjLl07rbm2FQ~COEtKjXCmWQbf4-9qpaQmLRUxWZKdqBZY-2L~A3LB9b2YvxLdiVt667zW0W3qQDrsGGlASwBi2E2lrsqzZxy6jsHJi6w0Ih1W-q75tSHGe4cIRlazYNd7LqpjdSmWVMNAyobSTyfTp0X9LyjmIwcoFIzy2oVnBOTl7lFPyROtT5TLiUdLpgXmW~OOXW~znqsQuhIUyapsJvWi9SisCYXqx1wgp5HWMFWqZ-bk0KWEGL9Jlw9gOpABjqRToMdifSqNvla7W~3I3RII84-D75g__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_703'
        unoptimized
      />
    </UsewebBox>
  )
}

const LearnText = () => {
  return (
    <UsewebText
      text={`Learn`}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const PlayAnEngagingGameToText = () => {
  return (
    <UsewebText
      text={`Play an engaging gameto get you excited to create!`}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
