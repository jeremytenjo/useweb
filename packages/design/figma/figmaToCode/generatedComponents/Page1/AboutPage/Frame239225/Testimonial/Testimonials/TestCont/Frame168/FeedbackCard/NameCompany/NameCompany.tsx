import React from "react";
import Box from "@useweb/ui/Box";
import Image from "@useweb/ui/Image";

import NameCompany from "./NameCompany/NameCompany";

export default function NameCompany() {
  return (
    <Wrapper>
      <Image />
      <NameCompany />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="NameCompany"
      sx={{
        display: "grid",
        width: "421px",
        height: "80px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "15px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};

const Image = () => {
  return (
    <Box
      data-id="Image"
      sx={{
        "& img": { width: "80px", height: "80px", borderRadius: "200px" },
      }}
    >
      <Image
        src="https://s3-alpha-sig.figma.com/img/5479/7eb7/3965ae1db1be6b752a21cfa1be540f86?Expires=1668988800&Signature=fKAvzmGoOknHj-yLuzY-2ZD7QDQVi0kQEsjDxNiUGsJFLXWyH-6YAGd8DhK~yK~VwD5BcbuqeslPLKNOh9U1u8eD8G5LEJLm9mShCL6zQugyw4NfG4jpJKvRIaGytBnWgc6qS7yhz0K-BfknyTJhrCg~Fo9D2rpFFBt2avYaLrme6wFu4zuvLlpa1y414k3lSlnuSoyIDTBiBR13-fHCDYtApmzxPtjuZLG4nyaNf7ldMMVIamEJPh7vsqKnirhzVomDPxl52ZayyrGzYt2RbixQtNM~6vbj2HDHtk6a1YHT3gRhFGHDo~AmHb9FmCYWkVJ8FGAW8eMVG-9A7k-4JQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA"
        width={80}
        height={80}
        alt="Image"
        unoptimized
      />
    </Box>
  );
};
