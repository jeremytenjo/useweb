import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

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
    <Box
      data-id='Frame_2048'
      sx={{
        display: 'grid',
        width: '347.93px',
        height: '429.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '36px',
        paddingBottom: '36px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle_703 = () => {
  return (
    <Box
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
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1672617600&Signature=lP3ZuekChvDVMztFp8KuwBGTmFwiSL~i2WiHgW7-PNtlYXZsV7SIZIpVPFVEZbnM3uX7C1Z2vAZpoi9Feryq7VliIfYy24A3-TfBuhPqqu77ctW-5v8LdVBWVn4tRIP6HzCeOVmoFEUaqCmBf5pgZVUz6DB-yk84xSsN6IinsZlHuFrzOA6B7LSH3fvNYqP4biq2poNh4bDZ6iy7bia-h7RiygGqL8D06MWby~FrX766TgWdi9FLrLR4Ilu5JuxLzUIJrsXaZr9ertynSao716wzFcl3jUwyL6fzR~oaIQgzHbHQM1ltEeoO2vqyrYfxgFaugKQK7SN4zSks1WNayQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_703'
        unoptimized
      />
    </Box>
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
        fontFamily: 'Poppins',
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
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
