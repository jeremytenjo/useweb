import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Logo() {
  return (
    <Wrapper>
      <Splitbrickacademynew2 />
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
        height: '48px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Splitbrickacademynew2 = () => {
  return (
    <Box
      data-id='Splitbrickacademynew2'
      sx={{
        '& img': { width: '202px', height: '48px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1669593600&Signature=bS7TejJrXt1gbjAuMNLq-fZv3uXlsBbGYPCO0CSLHWRftHvv3e8BUU3lLzT1WHgtqULUvLOt3jIGNmMJ-KILaCiosHRizpzP~TMRzvMs6N53fyLM2EW~1Npw5rSqI0-58wwfoRtFPPNKNMcN1vePcVIawUp7F0OSk14JMHkJ6IuFQzATEBlW1xzX07W6l83njoyaYWlJKq3RCUq-LXWUGdV-8cvK8jtbmXhRloLeMd8LbzKIl08sCjmE399lyZonII29YuUeeJNwyOhD1kQ8oYC7aTVl3r0~hgVrFiYrEuXzXPLSyU3BegSHK0sUxgIwwVXx0CZqGondh1SOhxkC8w__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={202}
        height={48}
        alt='Splitbrickacademynew2'
        unoptimized
      />
    </Box>
  )
}
