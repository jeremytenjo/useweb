import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Navigation from './containers/Navigation/Navigation'

export default function Inner() {
  return (
    <Wrapper>
      <Logo />
      <Navigation />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Inner'
      sx={{
        display: 'grid',
        width: '1440px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '120px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '120px',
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
        '& img': { width: '196px', height: '47px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1670198400&Signature=HGbAlGRVEK1IybKAah5Ojhwds166NQiDfvKoYDA364CC-YFgrRkYWTdXmMuat9Jvay5rwmVbDK54jwewQQK815erLiZy3ClrHD2Qn8~pdDjiuK72oPADA68VLpXsuCwytDNM5lwg0y6vwIZ-fVFVV6ZeS-Ls0Y29jOGaAglQwafPRgUJ4omvzTv7jhiTeMxppVdP3qMXm5CFnSGOBGrGIVNiWDXCKPFQl~waag-2EWqKe-uzhmDypspc-Jniyp8irGFBAneJJicx6erVlXmvsKf3vmj-Wvkh~DJoHTWd8InGorLljBY5jXbvZSX4krRLPmOwFzmwhDiy677UtJ8-AQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={196}
        height={47}
        alt='Logo'
        unoptimized
      />
    </Box>
  )
}
