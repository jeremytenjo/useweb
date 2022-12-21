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
        src='https://s3-alpha-sig.figma.com/img/f4ca/d59e/29fc56ac882ecaaf33de82a0ef87cddd?Expires=1672617600&Signature=SnOL6Z0-qwuOHFWxxGxCuM-B~hx9ASCn9ABmajkzb7S7znGddIX0lZKm4fNMvOfAuJL1SZbKTYFBJk5-kPTatYnBkNoZWxfObFDjW8D5yhdAC6hxeGogjtb9k1OkeyJk9-or09pyWSuhPVpqBk9Jk-qPsQecx12cM8i33Crk1z5IKfHrFNTmihLhzntmlUjdtwrPx-kDH-jhc3AvxjyIajFUuFchdNH1DD-tm8XVJ3JABActe5fLGpydYAeauGIsqZTMlmwd8HMz0MthlcRfIMMUMyNOaLwuBe-CW67bV~EMISublz-~NerYZomgb7pypCF9G9EPDU9eVQpLt2SzVQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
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
