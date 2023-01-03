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
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1673827200&Signature=nogxaBybCl9Bfzm1PGg2SkEOrwOrNumg7pQAwiq1APJIN8mDgGpuUtgInySG9GpWIdKXyGVvEsu6gZmD7X7CZUy8wromXbZh3t2T9zcfh5uxe8GW6FgDqRn0jgxWApw2fIU1M-oBppL3CoCUdIkGF89oB06PauY-9VOq2Ivx77Lu8BNo~Urto8H51v--mo25bJz5SYG1OrktQwD63X5pwxhx1ZAhE7BsoakFjf5Z2KQSa2BQZWO-3iXlVd-948yQ6Lasvj7sEH0IlmvTtcxdWOdd~b3-aFTq0mfJA7OMEFNgrLBcmJNcWNa1e5jOX1m1tI7VDAWNsqhGAc2TPZPlDw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={50}
        height={50}
        alt='Ellipse_25'
        unoptimized
      />
    </UsewebBox>
  )
}
