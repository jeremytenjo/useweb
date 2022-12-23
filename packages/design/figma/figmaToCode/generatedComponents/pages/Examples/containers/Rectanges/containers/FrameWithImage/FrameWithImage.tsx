import React from 'react'
import Box from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../icons/Innerimage/Innerimage'

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1672617600&Signature=UKmE2s2AsRDM9vPho-fFz7gUsD2Pn~TyaHjQOeX2T713WFAzDVf-VUgTIFnbw0YaTu~ZL-LDdh7Qlq-L4bvBFPJahuBMSO8jpp4sY91Ff9sBapkyxCA4x6EfNVSXcq98ILYE0xG3yoxi1KzcNbai7FY0tPCK1fcU4HGM5n5G45cUzixYYL35m7c-IW6O5cLHOd6BTUIgg-iMJzW1mN1Yg6USPYQLVJQ57W34cTiGv8FS3QFZmLpA7FpABEqFqoOF6zlCXBHl0jzv~C9dWiHd7Ixq0OweNFR-sJClgcELP68uhaIwzg697ieqkHb4Bl~54P-gd-XfiRp81KeyC3KBnA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4")',
          borderRadius: '4.485788345336914px',
        }}
        viewBox='0 0 172.14208984375 172.14208984375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FrameWithImage'
      sx={{
        display: 'grid',
        width: '173px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
