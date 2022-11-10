import React from "react";
import Box from "@useweb/ui/Box";

import Image from "@useweb/ui/Image";

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <VectorIcon
        sx={{
          width: "68px",
          height: "68px",
          position: "absolute",
          left: "262px",
          top: "188px",
        }}
        viewBox="0 0 68 68"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="IntroVideo"
      sx={{
        display: "grid",
        position: "relative",
        width: "592px",
        height: "444.5px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};

const Videoplacholder = () => {
  return (
    <Box
      data-id="Videoplacholder"
      sx={{ width: "592px", height: "444.5px", borderRadius: "16px" }}
    >
      Videoplacholder
    </Box>
  );
};

function Videoplacholder() {
  return (
    <Box
      data-id="Videoplacholder"
      sx={{
        "& img": { width: "592px", height: "444.5px", borderRadius: "16px" },
      }}
    >
      <Image
        src="https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1668988800&Signature=VSgVqzJcEcRNKjAMJwFUiRNvaoSQckOp8eQWnZr-RqrdrTGhdxvd-n7PbuM9H~k54u43iblXfEY-J9UQQ-~mc20gR5LnvV0xO9g86DRgbPpL9ZrQb0hnq1mht6GKWd73KGAZh57DCtIl94usWWThZD4Hm9PmYHkESbTsaHuuvAmH3oI5Ii2HJBL4wyEhZlNAtE0OTyg0HapKdEVZsvj~Tqr1M34m1sTKQ~ujjz2yfGmndzUN9DT4DZ~fY5EJBLd0QaoLzGYtvozZS1Ao75UiG-sAWUB75qRATUC90oUixewxKjuMr7SLKCukV0My9eBQZQS2rkRZSjd07W9z8LLVbA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
        width={592}
        height={444.5}
        alt="Videoplacholder"
        unoptimized
      />
    </Box>
  );
}

const VectorIcon = () => {
  return (
    <Box
      data-id="VectorIcon"
      sx={{
        width: "68px",
        height: "68px",
        position: "absolute",
        left: "262px",
        top: "188px",
      }}
    >
      VectorIcon
    </Box>
  );
};
