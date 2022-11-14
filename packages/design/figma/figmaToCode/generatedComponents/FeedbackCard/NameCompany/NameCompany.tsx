import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import NameCompany1 from './NameCompany/NameCompany'

export default function NameCompany() {
  return (
    <Wrapper>
      <Image />
      <NameCompany1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NameCompany'
      sx={{
        display: 'grid',
        width: '100%',
        height: '80px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15px',
        alignItems: 'center',
        alignContent: 'center',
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
          width: '80px',
          height: '80px',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderWidth: '3px',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/8f08/ee1d/c69acf5cc44532fdf2e064678ae0a6be?Expires=1669593600&Signature=XKfqHUbfBCJC1eKSJurd~RZH7hi4oMBorXhAnaI3sZ-7D-5KiRX9YbTTotz7Gce5cqiloN0sLjAo3ud9QBrplcspUxdQlS7UqpmKJRfr1Gdj-4uqKax4~br19oMgWybNI4lfXYTyu5qgEt5iOCb9ONVebxsTWWgDxLgE3DwG-ur4BSMU-kTUCFvGUMdDP2RLKVXV4iaOpuOo5w0twQEQInubTMpHkddTl7CNhd3NOjL16e~ylJeX~hkS64iV5LMjPSu3~MOXwz-C62hcbJDnzp~qOjdn59TB5JwZGKKIf6CSg9-ANNL1f2u6r08qDp5eLdDeWptBNPRrjlcxUlhs8w__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
