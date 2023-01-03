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
    <UsewebBox data-id='Header' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const HeaderImage = () => {
  return (
    <UsewebBox
      data-id='HeaderImage'
      sx={{
        '& img': {},
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/f4ca/d59e/29fc56ac882ecaaf33de82a0ef87cddd?Expires=1673827200&Signature=eU5fXdoBF-NltWIaisw1MGkSe6JHty8dktwqbpFSoRrX~Z7P6w2DLdatrjUQomIJCNGncg8gQ2D5RCoZBHIGw-h7dK3eulCglws4cZLSdrM3DJII5acyunsJkFe2vyVgtJ8p4wmgsTN2JzKk8NyPVqbPO6EvTJo88RzZ6zebNb4pv0FLirBKKYuSMcMtxWNyyyJ8nfFJI1f8FR2QkLrAOU3DnZz-BNqejQMHHoiVJXMWt~DjklDQjSj7nIYhynxto7pEQjDA2a10r90-vy5Y4tYZ7iEAjGYKcOPiKME8puSW4GitoeA31EVYyOnBGpuZ5~HQA0~X-FWMimU93gazMw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={undefined}
        height={undefined}
        alt='HeaderImage'
        unoptimized
      />
    </UsewebBox>
  )
}

const MrBeastText = () => {
  return <UsewebText text={`MrBeast`} sx={{}} />
}
