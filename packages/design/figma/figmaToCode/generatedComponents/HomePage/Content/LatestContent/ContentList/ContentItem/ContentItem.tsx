import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function ContentItem() {
  return (
    <Wrapper>
      <Rectangle733 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContentItem'
      sx={{
        display: 'grid',
        width: '95px',
        height: '435px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle733 = () => {
  return (
    <Box
      data-id='Rectangle733'
      sx={{
        '& img': {
          width: '336px',
          height: '435px',
          color: 'rgba(154, 252, 205, 1)',
          backgroundColor: 'rgba(154, 252, 205, 1)',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/fff3/15d1/d2bdf3cb786a46044b04007b25095bfd?Expires=1669593600&Signature=F-oMRcB9Vw2efjdmKPDxIEV5GJKR5xe8F-AK85RuEImFIF1yohVp7PmUGkqwzLmfW5yT3TqyEUebQj4RpT3HyACnkjozB5m75iO3yYDcHOmvpMrumBag0Y~CPhh0SRjVXkvgzdQYmvVnPXgz7vZshEPF~-UeY7e4TDS5C~RESi6VdqCKuAq4-ES0DEvZV467hbYnw9wkX6WR190MicVtizp~YkwS-TrFTkysNsDb~b-LQUc04BFi3Z9FyJ0EUA0Bl8JmTPcEiSZgtG1lSF-eT72SbXoIqTyduxT37uN32rL2Ek4onB5qLEvHtq5mtMGE1dPaGMbRrjgeaIQdIRKGmQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={336}
        height={435}
        alt='Rectangle733'
        unoptimized
      />
    </Box>
  )
}
