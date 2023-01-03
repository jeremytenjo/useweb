import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame_2049() {
  return (
    <Wrapper>
      <Rectangle_707 />
      <CreateText />
      <LearnHowToBuildAndCoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_2049' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Rectangle_707 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_707'
      sx={{
        '& img': {},
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/ec60/7dec/74d9c75e16fd3c16cae344729472c266?Expires=1673827200&Signature=XHTXZnLRxfKrHZfHgje2jxy6cSiYPTr4iDq~5~f72Ru9C97H5tLNLkYxiRNeb~vg5Pb2K3arHR5eU6rYwAgcwh-9Iv7TJGEna49ItgJ-5C0hQKRHVuNjQYY1Mgbc-CeUF7pMe3rWiGUJcUAtvlaAkxjiS8j8glLdYYVea7jeavnbb1H1GiT9fuCYnmpi5OKiJs5kxhHW7QfCDAJdQFMyG8ceP~HDy3QJgimK90MLko6CCklEnrOliS49wtc-rtgX3puyVYXzHjoP8~7qbiPN70xTKo9AYB9INy~jKjRmNaXNDUSpbx8MAsoYuX95koM9iRcijlNd6TNEj0wz8KScYw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={undefined}
        height={undefined}
        alt='Rectangle_707'
        unoptimized
      />
    </UsewebBox>
  )
}

const CreateText = () => {
  return <UsewebText text={`Create`} sx={{}} />
}

const LearnHowToBuildAndCoText = () => {
  return <UsewebText text={`Learn how to build and code the game.`} sx={{}} />
}
