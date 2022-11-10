import React from "react";
import Box from "@useweb/ui/Box";

import Image from "@useweb/ui/Image";
import Navigation from "./Navigation/Navigation";

export default function Inner() {
  return (
    <Wrapper>
      <Logo />
      <Navigation />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Inner"
      sx={{
        display: "grid",
        width: "1440px",
        height: "50px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "298px",
        justifyContent: "space-between",
        alignItems: "start",
        paddingLeft: "120px",
        paddingRight: "120px",
      }}
    >
      {children}
    </Box>
  );
};

const Logo = () => {
  return (
    <Box data-id="Logo" sx={{ width: "196px", height: "47px" }}>
      Logo
    </Box>
  );
};

function Logo() {
  return (
    <Box
      data-id="Logo"
      sx={{
        "& img": { width: "196px", height: "47px" },
      }}
    >
      <Image
        src="https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1668988800&Signature=Ps6TNv30gkhDQ0ZhMigoB3COIsm9n5LjGvL49IXSMfQQL6vRTOkaGn5sZ9eUT3r51ZvXznSmakeNQ3hUgF4pQht6thueMaedg9ZFJJ39Xtow6yF3rB3OhRbcV4ubzxH37-J0qflpm-kLaFttf5rWavLp1jea0UcmGcllIzsdr8xkvYk0ugTl2mzOpuO-Labq7LDEg79gg-ZnWwlvQs-rdmB8Pgoe9GD1WzQQPOCgNMIwfoqlfzMBSkMXvc9FbTDIBh7DPDDLSCzLu~QJu5c1Yl0UW6O79O2YVAL2XN86olvw0e2gnPR~0tsGLDXalOOwUudYBsto2IfvnjIeWWCZkw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
        width={196}
        height={47}
        alt="Logo"
        unoptimized
      />
    </Box>
  );
}
