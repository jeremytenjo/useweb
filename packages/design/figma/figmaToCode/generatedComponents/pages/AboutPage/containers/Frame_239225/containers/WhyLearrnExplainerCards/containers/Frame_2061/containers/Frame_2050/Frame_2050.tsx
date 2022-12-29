import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame_2050() {
  return (
    <Wrapper>
      <Rectangle_705 />
      <GrowText />
      <LearnHowToAdvertiseAText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_2050'
      sx={{
        display: 'grid',
        width: '347.93px',
        height: '440.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '27px',
        paddingBottom: '27px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Rectangle_705 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_705'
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
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1673222400&Signature=V9QxfRI5mjQa6NfBybgx2kfy8r5JAHRgRNBm06Q2LlBDNL3d7Ow1Yu1RWj93nmF~A3qpMtyCPlTWTGGvAv-xP-B3iFeUU-sN5NWO-uxhMRJpqTUsDhrp7EkV7YpWcwHbXfdfMxVYlaMybsN6kXoN8cGYCNbj7GRtDp2rPqDABP1Bo49I2Ynr2W82N0lB5SmbHBLI64NNMyVCXeP4dxCzTGR7Mkxy-5Hy8BKjgs9rkKf43QldcYtKngr2nsHOrT9EUfmuth5JUAEuXLxLasA0XW17waDwWxSHQftdkm9CG9oFHSwLzIddqN5zfuGsv1AKpufP1u1nYm6Q1BKlbPmeEg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_705'
        unoptimized
      />
    </UsewebBox>
  )
}

const GrowText = () => {
  return (
    <UsewebText
      text={`Grow`}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const LearnHowToAdvertiseAText = () => {
  return (
    <UsewebText
      text={`Learn how to advertise and market your game to get players!`}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
