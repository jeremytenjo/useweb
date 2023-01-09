import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export type LogoProps = any

export default function Logo() {
  return (
    <Wrapper>
      <Splitbrickacademynew_2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '202px',
        height: '48px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Splitbrickacademynew_2 = () => {
  return (
    <UsewebBox
      data-id='Splitbrickacademynew_2'
      sx={{
        '& img': { width: '202px', height: '48px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1674432000&Signature=InrDVoP4uR3BZv88LdA~S08fyxAVQ1PJplix~YhW-UtHKheiRyBjIF8~RO~h9bWj37lAnKuCF~j1S271IEmVD0mQOX1hwWXIMhYC2i4ZNCimbEEVDPWpuptw2zmGr798A5dPXCK3bT8IzD6Geyo2BTr7IROpfrQbTOq-kYggIYP52-EPDvrhONowx-o6M9J1-3fR3yFtJdcfmy8NBofKrkBaIEHvJexD0dAyEIztcVDixQ43FIv4hdNVobC6ErGCncdj7tZ1YJLZUEo9CdLl2ySG4S2xW5IJ6lnzL7fX4yiFAmIY5Ob6WiZ2Jrd7~3Z5h7wLdh~qQvcHGgUJFI1VHw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={202}
        height={48}
        alt='Splitbrickacademynew_2'
        unoptimized
      />
    </UsewebBox>
  )
}
