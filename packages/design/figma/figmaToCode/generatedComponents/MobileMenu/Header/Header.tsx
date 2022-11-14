import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Header() {
  return (
    <Wrapper>
      <Logo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '166px',
        height: '34.91px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const Logo = () => {
  return (
    <Box
      data-id='Logo'
      sx={{
        '& img': { width: '146px', height: '34.91px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1669593600&Signature=bS7TejJrXt1gbjAuMNLq-fZv3uXlsBbGYPCO0CSLHWRftHvv3e8BUU3lLzT1WHgtqULUvLOt3jIGNmMJ-KILaCiosHRizpzP~TMRzvMs6N53fyLM2EW~1Npw5rSqI0-58wwfoRtFPPNKNMcN1vePcVIawUp7F0OSk14JMHkJ6IuFQzATEBlW1xzX07W6l83njoyaYWlJKq3RCUq-LXWUGdV-8cvK8jtbmXhRloLeMd8LbzKIl08sCjmE399lyZonII29YuUeeJNwyOhD1kQ8oYC7aTVl3r0~hgVrFiYrEuXzXPLSyU3BegSHK0sUxgIwwVXx0CZqGondh1SOhxkC8w__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={146}
        height={34.91}
        alt='Logo'
        unoptimized
      />
    </Box>
  )
}
