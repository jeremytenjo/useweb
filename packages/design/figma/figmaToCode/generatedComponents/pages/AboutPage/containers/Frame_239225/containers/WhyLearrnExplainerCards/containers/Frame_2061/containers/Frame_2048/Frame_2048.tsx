import React from 'react'
import UsewebBox from '@useweb/ui/Box'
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
    <UsewebBox data-id='Frame_2048' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Rectangle_703 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_703'
      sx={{
        '& img': {},
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66d0/752a/2dafabed8c61acbbbd50ef297b2c483d?Expires=1673827200&Signature=K2Pk8EFsNjjWyOkLamROTfzCgxE6etlsoMG8k7Ih6MoZebaZ88TaKvtaQmdWqEesFtKIlpOdrMbz-A1Zu~w7Y5mOBeiPgaZ3mONxNLQG0M6~Untv3x8rt15x1WEBIebPewXhX~AzKGQ89wQ6CUkwalTd~H0z~B61lH3BMvPBHJuiUJbyhEUfyYyQ6EX29rv2s8Vijj69glHHYghPb-3NCOkCA7FqYypXzWZp2kl2C7jGllHa65kheUl0L6d8gNwARLm7wNuzMQGuIMCF3bIwuHOiwBNpfZVMQd9uIE666u8EeUbPi8nWgv-j9N8LnBsK26KqDugnbDtac-C1aXQTKA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={undefined}
        height={undefined}
        alt='Rectangle_703'
        unoptimized
      />
    </UsewebBox>
  )
}

const LearnText = () => {
  return <UsewebText text={`Learn`} sx={{}} />
}

const PlayAnEngagingGameToText = () => {
  return (
    <UsewebText text={`Play an engaging gameto get you excited to create!`} sx={{}} />
  )
}
