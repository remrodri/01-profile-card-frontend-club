import { Box, IconButton } from "@mui/material";
import React from "react";

interface SocialIconProps {
  src: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ src }) => {
  return (
    <IconButton
      sx={{
        width: "40px",
        height: "40px",
        transition: "all .25s ease",
        "&:hover": {
          // opacity: 0.7,
          transform: "scale(1.1)",
          backgroundColor: "rgba(215, 214, 214, 0.68)",
        },
      }}
    >
      <Box
        component="img"
        src={src}
        sx={{
          width: "20px",
          height: "20px",
          display: "block",
          objectFit: "contain",
        }}
      />
    </IconButton>
  );
};

export default SocialIcon;
