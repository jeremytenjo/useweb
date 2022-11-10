import React from "react";
import Box from "@useweb/ui/Box";

import Image from "@useweb/ui/Image";

export default function Rectanges() {
  return (
    <Wrapper>
      <ReactangleLinerarGradient />
      <ReactangleImage />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Rectanges"
      sx={{
        display: "grid",
        width: "656px",
        height: "143px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const ReactangleLinerarGradient = () => {
  return (
    <Box
      data-id="ReactangleLinerarGradient"
      sx={{
        width: "318px",
        height: "143px",
        background:
          "linear-gradient(0deg, rgba(0, 154, 117, 1) 0%, rgba(18, 3, 201, 0.92) 100%)",
      }}
    >
      ReactangleLinerarGradient
    </Box>
  );
};
const ReactangleImage = () => {
  return (
    <Box data-id="ReactangleImage" sx={{ width: "318px", height: "143px" }}>
      ReactangleImage
    </Box>
  );
};

function ReactangleImage() {
  return (
    <Box
      data-id="ReactangleImage"
      sx={{
        "& img": { width: "318px", height: "143px" },
      }}
    >
      <Image
        src="https://s3-alpha-sig.figma.com/img/0cc3/8b65/7eef3b04ece586b2b549f56c820843ab?Expires=1668988800&Signature=cMe3WVmSg8SrLPv2JE6JgZMrCZ0ba2Lmm67wC9-fTSVrab-2qq9nS6J9Vvh22s-DTDoXfJiWS9GFoiiaUapGR8Y0T3k3CyfJGYCy3vGoYF9lfjprxa8D9637Vkf-G-PILi8k6Qn7rR~kAwJqH2zNoKuKLN02krW7YBB48TSPRzneq6g24BD6G-TuL1wXXsXZwhhNAQ2GoBaj0BVuhotmMl2m9YYw0eGbNcZjhmgWkw176Wl0RZfiI~bB6LPBlmj8XFf8RhJsAkQdMruZ0UcEOya2PY0WyujLEih6WCD-RB3c1fL-o~3AfapxUL8~aLic0TeZkJi-3mFiZ6MMvfngTw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
        width={318}
        height={143}
        alt="ReactangleImage"
        unoptimized
      />
    </Box>
  );
}
