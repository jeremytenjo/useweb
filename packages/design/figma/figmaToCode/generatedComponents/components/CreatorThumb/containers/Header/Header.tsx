import React from 'react'
import Box from '@useweb/ui/Box'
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
    <Box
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
    </Box>
  )
}

const HeaderImage = () => {
  return (
    <Box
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
        src='https://s3-alpha-sig.figma.com/img/f4ca/d59e/29fc56ac882ecaaf33de82a0ef87cddd?Expires=1671408000&Signature=QnSzmk7IvabRmi1ha1chFhzqBsxAPPyF4HDosIu7hat1iBfCZqw2rrA7flVZxJKEoXZ8yfGZh-TF7C9oGOHb97~1KkP3aNkttEb6jtmsAlSNwGN9ufo5XE1-iKsyMa4Phr0NZrlKwHJQw6I~T2OSIbnkRB6rRy1~lxfLvXEsmTUrJzJqUFuUQNGvK~sSWh9cTnuLQQEBUU5VrnFPu06DA51aA1aGEEzrF0j-fj8hhQmfumAoe4SgmU8CjvlReYZ7V6sQ5LMR~NqdvCbAIVHUA2Tz6KaIhg9AUAoL2gdl1h0NApoIus2Exk8h1aBbG83fXUen1TK3j~6KwWEXZvOyeg__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={54}
        height={54}
        alt='HeaderImage'
        unoptimized
      />
    </Box>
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
