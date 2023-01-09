import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export type HeaderProps = any

export default function Header() {
  return (
    <Wrapper>
      <HeaderImage />
      <MrBeastText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '12px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const HeaderImage = () => {
  return (
    <UsewebBox
      data-id='HeaderImage'
      sx={{
        '& img': {
          width: '54px',
          height: '54px',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'rgba(213, 224, 213, 1)',
          borderRadius: '50px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/f4ca/d59e/29fc56ac882ecaaf33de82a0ef87cddd?Expires=1674432000&Signature=XdXRfayGMG-nrxq0wYTA8RmtPGfi6lEsRkByR6ALBrUrWKBA0YY4wLUd0CKogiZnmwTxZfOFgV21V~8umTHvEk6JHMM0m13AwqQMcjeIaRg346Pr-i~4o5QiJHuxmm3L8gA8kz~p9I5-ZGxh9cJ8XWgwAUZ-w9l2zRMO9~pK96jCDbSfnktbjQqlyaEF1~1Mi7qI1oc9fOgI~qYCIYQqAVcyyVkriVuO6K05XhsC6q4yuG3F0pPhHSQImVvM3HEaF4J8M9E02ISoBruWkNV5yJPfV7GHOUgDAGhqWhimjDuhu56UdPQLJHF9~MYkL7RNcbg03iKypsn0tH4ozJ4zUA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={54}
        height={54}
        alt='HeaderImage'
        unoptimized
      />
    </UsewebBox>
  )
}

const MrBeastText = () => {
  return (
    <UsewebText
      text={`MrBeast`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 700,
        fontSize: 16,
        lineHeight: '0px',
        textAlign: 'left',
      }}
    />
  )
}
