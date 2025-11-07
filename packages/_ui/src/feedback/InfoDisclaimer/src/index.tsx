import React from 'react'
import { createSvgIcon } from '@mui/material'
import Disclaimer from '@useweb/ui/Disclaimer'
import type { DisclaimerProps } from '@useweb/ui/Disclaimer'

export type InfoDisclaimerProps = {
  id: string
  disclaimer: any
  disclaimerSx?: DisclaimerProps['sx']
  triggerSx?: DisclaimerProps['sx']
  sx?: DisclaimerProps['sx']
}

export default function InfoDisclaimer(props: InfoDisclaimerProps) {
  return (
    <Disclaimer
      id={props.id}
      sx={props.sx}
      trigger={
        <HelpIcon
          sx={{
            fontSize: '14px',
            cursor: 'pointer',
            ...(props.triggerSx ?? {}),
          }}
        />
      }
      disclaimerWrapperSx={props.disclaimerSx}
      disclaimer={props.disclaimer}
    />
  )
}

const HelpIcon = createSvgIcon(
  <svg viewBox='0 0 12 13' fill='none' xmlns='http://www.w3.org/2000/svg'>
    <path
      d='M6 12.9501C2.6862 12.9501 0 10.2639 0 6.95007C0 3.63627 2.6862 0.950073 6 0.950073C9.3138 0.950073 12 3.63627 12 6.95007C12 10.2639 9.3138 12.9501 6 12.9501ZM6 11.7501C7.27304 11.7501 8.49394 11.2444 9.39411 10.3442C10.2943 9.44401 10.8 8.22311 10.8 6.95007C10.8 5.67703 10.2943 4.45614 9.39411 3.55596C8.49394 2.65579 7.27304 2.15007 6 2.15007C4.72696 2.15007 3.50606 2.65579 2.60589 3.55596C1.70571 4.45614 1.2 5.67703 1.2 6.95007C1.2 8.22311 1.70571 9.44401 2.60589 10.3442C3.50606 11.2444 4.72696 11.7501 6 11.7501ZM5.4 8.75007H6.6V9.95007H5.4V8.75007ZM6.6 7.76307V8.15007H5.4V7.25007C5.4 7.09094 5.46321 6.93833 5.57574 6.82581C5.68826 6.71329 5.84087 6.65007 6 6.65007C6.17045 6.65006 6.33739 6.60165 6.48139 6.51047C6.6254 6.41929 6.74056 6.28909 6.81346 6.13502C6.88637 5.98095 6.91402 5.80935 6.89321 5.64018C6.8724 5.47101 6.80397 5.31122 6.6959 5.17942C6.58783 5.04762 6.44455 4.94921 6.28273 4.89566C6.12092 4.8421 5.94722 4.83559 5.78185 4.8769C5.61649 4.9182 5.46625 5.00561 5.34862 5.12896C5.23099 5.25231 5.15081 5.40653 5.1174 5.57367L3.9402 5.33787C4.01318 4.97312 4.18171 4.6343 4.42855 4.35602C4.6754 4.07775 4.99171 3.87002 5.34515 3.75407C5.6986 3.63811 6.07649 3.61808 6.44021 3.69604C6.80393 3.774 7.14042 3.94714 7.41529 4.19777C7.69016 4.44839 7.89355 4.76752 8.00467 5.12251C8.11578 5.47751 8.13064 5.85564 8.04772 6.21826C7.9648 6.58088 7.78707 6.91497 7.53271 7.18639C7.27835 7.45781 6.95648 7.65682 6.6 7.76307Z'
      fill={'black'}
    />
  </svg>,
  'HelpIcon',
)
