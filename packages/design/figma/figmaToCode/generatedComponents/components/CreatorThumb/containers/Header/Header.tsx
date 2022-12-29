import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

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
        src='https://s3-alpha-sig.figma.com/img/f4ca/d59e/29fc56ac882ecaaf33de82a0ef87cddd?Expires=1673222400&Signature=AVR47lkVko6aAPiOMOr1dLmfbAwHt5e3cam1MeGJKOYPD8pW1wWa0Jp10-jdU8SX2zV-b0mgwKYJ9SuKKecLMO-tG9mNOrctlMRjsvyV1xH06hR6TuSA7ipWqQp5DSJkV4y0bj8LAJFAXLscXULeVPoeglodCC12RUeNQm8ZQ5yFfFj3yYjjmAT9DzSDelAc7tjYpFRUn1OI8lmh0f4sBWo2nWjrW75TFfw8qXYmkLno9CXk2-QBqu-0FpLa5Zwa07KSSR99fXpKnfuY0SApuFoRNeWmyXOLzHgjE7V~B0VKrOOe2i6S7-Sb9J2erGgLfVZ23BvQSSm1sNkABrPPeQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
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
        fontFamily: 'Inter',
        lineHeight: '0px',
        textAlign: 'left',
      }}
    />
  )
}
