import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export type LogoProps = any

export default function Logo() {
  return (
    <Wrapper>
      <Logo0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '145px',
        height: '34.34px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Logo0 = () => {
  return (
    <UsewebBox
      data-id='Logo0'
      sx={{
        '& img': { width: '145px', height: '34.34px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1674432000&Signature=InrDVoP4uR3BZv88LdA~S08fyxAVQ1PJplix~YhW-UtHKheiRyBjIF8~RO~h9bWj37lAnKuCF~j1S271IEmVD0mQOX1hwWXIMhYC2i4ZNCimbEEVDPWpuptw2zmGr798A5dPXCK3bT8IzD6Geyo2BTr7IROpfrQbTOq-kYggIYP52-EPDvrhONowx-o6M9J1-3fR3yFtJdcfmy8NBofKrkBaIEHvJexD0dAyEIztcVDixQ43FIv4hdNVobC6ErGCncdj7tZ1YJLZUEo9CdLl2ySG4S2xW5IJ6lnzL7fX4yiFAmIY5Ob6WiZ2Jrd7~3Z5h7wLdh~qQvcHGgUJFI1VHw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={145}
        height={34.34}
        alt='Logo0'
        unoptimized
      />
    </UsewebBox>
  )
}
