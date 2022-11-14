import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Title from './Title/Title'

export default function Thumb() {
  return (
    <Wrapper>
      <Background />
      <Title />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Thumb'
      sx={{
        display: 'grid',
        width: '100%',
        height: '243px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Background = () => {
  return (
    <Box
      data-id='Background'
      sx={{
        '& img': {
          width: '320px',
          height: '242px',
          color: 'rgba(217, 217, 217, 1)',
          backgroundColor: 'rgba(217, 217, 217, 1)',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/f917/4195/c491861983721cdc6edefa3cd35ab773?Expires=1669593600&Signature=LqTewBgNvwlpl~pAsTCx1hGPswBkey6rD0YEuPwNn79JyeNhdMOo0kPwpkN0~hS8mdDo~2NeqOPdvM8RsUBcTvVJhcc5imgGQto1XDo8UMDAnPae-glZ4x51qIQDuc7~hhyXQ525NEhFhmx7mPQ0b8hHbj4Qe~P3ULdfoSH2KRVyKDEgT2PsatsY7bcIue9Iasn94TjGXUsq7BJpMdLd6fT1yUb-4GgPr~xbzJAmp9AywkpOL5u66JkgzTRy5Jo83dr8RxNvNkiuRgNT3lMhXNYfboN7uxe23qBsSA1EOAjzs5HVGIqcSWyrnKjN-4-C6bOLWlbDJw3LxlCGxi33mA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={320}
        height={242}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
