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
    <UsewebBox
      data-id='Frame_2049'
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

const Rectangle_707 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_707'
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
        src='https://s3-alpha-sig.figma.com/img/ec60/7dec/74d9c75e16fd3c16cae344729472c266?Expires=1673827200&Signature=XHTXZnLRxfKrHZfHgje2jxy6cSiYPTr4iDq~5~f72Ru9C97H5tLNLkYxiRNeb~vg5Pb2K3arHR5eU6rYwAgcwh-9Iv7TJGEna49ItgJ-5C0hQKRHVuNjQYY1Mgbc-CeUF7pMe3rWiGUJcUAtvlaAkxjiS8j8glLdYYVea7jeavnbb1H1GiT9fuCYnmpi5OKiJs5kxhHW7QfCDAJdQFMyG8ceP~HDy3QJgimK90MLko6CCklEnrOliS49wtc-rtgX3puyVYXzHjoP8~7qbiPN70xTKo9AYB9INy~jKjRmNaXNDUSpbx8MAsoYuX95koM9iRcijlNd6TNEj0wz8KScYw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_707'
        unoptimized
      />
    </UsewebBox>
  )
}

const CreateText = () => {
  return (
    <UsewebText
      text={`Create`}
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

const LearnHowToBuildAndCoText = () => {
  return (
    <UsewebText
      text={`Learn how to build and code the game.`}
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
