import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'
import UsewebImage from '@useweb/ui/Image'

export default function Ctas() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Dashboard</UsewebButton>
      <Ellipse_25 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '200px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Ellipse_25 = () => {
  return (
    <UsewebBox
      data-id='Ellipse_25'
      sx={{
        '& img': { width: '50px', height: '50px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1673222400&Signature=O86RUU15YEA3B0m6Bl1M2IZ1CoMKxHIk5X6QJZHhr9TLuzFbPpBQZB5LZftFoL1BwJkqVyaWJVXcBO5iHq8MDDeQJp6TU-MS6~21dziObPeD6x5TVcg4i14tOtTdGcTnRPiHKmIcBS3YF0OVvY66BvhPaDLUbgq49Scp74mBIBO00kdTcg7w-HvvhDeNZI-Ef0Nj55Nfgeu92K6EtAtz6UrZjKSwBD2c0Ddmcj4GZARqKmd05u9idfXmpwtmckDT~8b4v88vpgkunC~Jcq67tK5zZKUAaRs~OOx0YlC7P2j7HuXkE4P3IbmXGtZrbRqjunE0EUGn-A-0TIc0flV-QQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={50}
        height={50}
        alt='Ellipse_25'
        unoptimized
      />
    </UsewebBox>
  )
}
