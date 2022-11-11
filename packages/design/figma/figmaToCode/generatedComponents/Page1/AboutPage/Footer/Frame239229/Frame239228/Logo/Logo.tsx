import React from "react";
import Box from "@useweb/ui/Box";
import ImageComponent from "@useweb/ui/Image";

export default function Logo() {
  return (
    <Wrapper>
      <Splitbrickacademynew2 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Logo"
      sx={{
        display: "grid",
        width: "202px",
        height: "48px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};

const Splitbrickacademynew2 = () => {
  return (
    <Box
      data-id="Splitbrickacademynew2"
      sx={{
        "& img": { width: "202px", height: "48px" },
      }}
    >
      <ImageComponent
        src="https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1668988800&Signature=Ps6TNv30gkhDQ0ZhMigoB3COIsm9n5LjGvL49IXSMfQQL6vRTOkaGn5sZ9eUT3r51ZvXznSmakeNQ3hUgF4pQht6thueMaedg9ZFJJ39Xtow6yF3rB3OhRbcV4ubzxH37-J0qflpm-kLaFttf5rWavLp1jea0UcmGcllIzsdr8xkvYk0ugTl2mzOpuO-Labq7LDEg79gg-ZnWwlvQs-rdmB8Pgoe9GD1WzQQPOCgNMIwfoqlfzMBSkMXvc9FbTDIBh7DPDDLSCzLu~QJu5c1Yl0UW6O79O2YVAL2XN86olvw0e2gnPR~0tsGLDXalOOwUudYBsto2IfvnjIeWWCZkw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
        width={202}
        height={48}
        alt="Splitbrickacademynew2"
        unoptimized
      />
    </Box>
  );
};
