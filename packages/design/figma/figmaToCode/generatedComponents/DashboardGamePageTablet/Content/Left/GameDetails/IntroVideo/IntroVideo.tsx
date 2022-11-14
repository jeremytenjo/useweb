import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButton from './PlayButton/PlayButton'

export default function IntroVideo() {
  return (
    <Wrapper>
      <Image />
      <PlayButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IntroVideo'
      sx={{
        display: 'grid',
        width: '871px',
        height: '370px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Image = () => {
  return (
    <Box
      data-id='Image'
      sx={{
        '& img': {
          width: '871px',
          height: '370px',
          color: 'rgba(72, 145, 255, 1)',
          backgroundColor: 'rgba(72, 145, 255, 1)',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/8365/3ff8/82b9c7770c71f54c2fa359a986980120?Expires=1669593600&Signature=LpVTgGmv5ECRlCLvce7gSgyM~~1gnL5usLKvt5ANPBYW9jsrln85bd2zTfRFAzszGPs8gOK13PKgzdHfCf92KxBQM3F~O5l8mj3V5Es0O5vTGhJ~LvAO4RZRWBr8LkrFrBVnZxcm4uhnEMCmDrBGfHbKE1Iyv6eA2uliekgw~kjCGdINDweqniizevE2HRwQM6sR6DtX6D78IFD8ESUAASqLF3NfRWRlLdXgpVIFR-OUQTXqcYH9lJnnlf8KW0a3~sPcwV0d~xejUxfTjTFlefbvrDX-mQXhgu12WtkhT9UGSEcglo8lNkejsF4UOJ4i8kLl9BE6PqyENtBzIbdeAA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={871}
        height={370}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
