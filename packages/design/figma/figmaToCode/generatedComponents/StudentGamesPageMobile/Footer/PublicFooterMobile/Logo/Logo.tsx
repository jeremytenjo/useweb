import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Logo() {
  return (
    <Wrapper>
      <Logo0 />
      <DonTBeAPlayerBeACreaText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '202px',
        height: '68px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Logo0 = () => {
  return (
    <Box
      data-id='Logo0'
      sx={{
        '& img': { width: '157px', height: '37.18px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1669593600&Signature=bS7TejJrXt1gbjAuMNLq-fZv3uXlsBbGYPCO0CSLHWRftHvv3e8BUU3lLzT1WHgtqULUvLOt3jIGNmMJ-KILaCiosHRizpzP~TMRzvMs6N53fyLM2EW~1Npw5rSqI0-58wwfoRtFPPNKNMcN1vePcVIawUp7F0OSk14JMHkJ6IuFQzATEBlW1xzX07W6l83njoyaYWlJKq3RCUq-LXWUGdV-8cvK8jtbmXhRloLeMd8LbzKIl08sCjmE399lyZonII29YuUeeJNwyOhD1kQ8oYC7aTVl3r0~hgVrFiYrEuXzXPLSyU3BegSHK0sUxgIwwVXx0CZqGondh1SOhxkC8w__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={157}
        height={37.18}
        alt='Logo0'
        unoptimized
      />
    </Box>
  )
}

const DonTBeAPlayerBeACreaText = () => {
  return (
    <UsewebText
      text={'Dont be a player, be a creator'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '28px',
        textAlign: 'left',
      }}
    />
  )
}
