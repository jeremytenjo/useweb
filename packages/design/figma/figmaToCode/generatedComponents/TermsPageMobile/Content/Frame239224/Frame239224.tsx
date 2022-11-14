import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239224() {
  return (
    <Wrapper>
      <ByAccessingThisWebsiText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239224'
      sx={{
        display: 'grid',
        width: '360px',
        height: '3450px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const ByAccessingThisWebsiText = () => {
  return (
    <UsewebText
      text={
        'By accessing this website, you are agreeing to be bound by these website Terms and Conditions of Use, all applicable laws, and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.Content Copyright PolicyThe site design, logo, video content subject to copyright  2019-present | Splibrick Academy LLCUser contributions licensed under CC by-SA 3.0 with attribution required.MembershipsBilling: Subscription fees for the PRO Membership are recurring payments (except where identified as otherwise, such as the Lifetime Membership and Single Course Purchases). The term may be monthly, quarterly, or annual, as described in the course of the transaction. Your subscription begins upon payment of the first installment of subscription fees. The subscription renews at the specified interval as applicable upon the payment of automatically recurring subscription fees. Monthly or annual fees are charged on the same day of the month that the subscription began. (For example, if a monthly subscription began on the 29th, 30th, or 31st day of a month, then membership will renew on the last day of any month that doesnt have that many days.)Cancellations and Refunds: You can cancel your Memberships at any time. If you purchase a subscription that automatically renews, you may cancel the subscription any time before the end of the current billing period, and the cancellation will take effect immediately.Lapsed Payment: If payment for a subscription fails, the user account will be downgraded and granted a 7-day grace period to update the payment source. If a successful payment is not made within 7 days the membership will be fully canceled, and renewal will be subject to current prices.DisclaimerThe materials on the Splibrick Academy website are provided as is. Splibrick Academy makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights. Further, Fireship.io does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet website or otherwise relating to such materials or on any sites linked to this site.LimitationsIn no event shall Splibrick Academy liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Splibrick Academy Internet site, even if Splibrick Academy or a Splibrick Academy authorized representative has been notified orally or in writing of the possibility of such damage. Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.Intellectual Property RightsSplibrick Academy is committed to protecting intellectual property rights. Splibrick Academy strictly follows DMCA guidelines for unauthorized use of copyrighted material. Any inquires regarding the reproduction of the content on this site must be directed to the party holding the proprietary rights to the specified content. You shall not distribute, publish, transmit, modify, display or create derivative works from material obtained with this service. To file a notice of copyright infringement with Fireship.io, you will need to provide a written communication that follows the guidelines set in Section 512(c)(3) of the Digital Millennium Copyright Act (the DMCA).Governing LawAny claim relating to the Splibrick Academy website shall be governed by the laws of the State of Arizona without regard to its conflict of law provisions. General Terms and Conditions apply to the Use of a Web Site.'
      }
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 700,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
