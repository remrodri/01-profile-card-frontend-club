import { Avatar, Box, Card, Chip, Typography } from "@mui/material";
import perfil from "../../assets/perfil.jpeg";
import x from "../../assets/x.svg";
import linkedin from "../../assets/linkedin-icon.svg";
import facebook from "../../assets/facebook.svg";
import SocialIcon from "./SocialIcon";

const CardComponent = () => {
  return (
    <Card
      sx={{
        width: 300,
        background: "rgba(217, 217, 217, 0.48)",
        borderRadius: "10px",
        boxShadow: "0 4px 30px rgba(217,217, 217, 0.6)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        border: "1px solid rgba(217, 217, 217, 0.4)",
      }}
    >
      <Box
        sx={{
          height: "140px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
        }}
      >
        <Avatar
          src={perfil}
          sx={{
            width: 100,
            height: 100,
          }}
        />
      </Box>
      <Box
        sx={{
          height: "75px",
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "10px",
          flexDirection: "column",
        }}
      >
        <Typography fontSize="1rem" fontFamily="Poppins, sans-serif">
          Rembert Rodrigo
        </Typography>
        <Chip
          label="Bolivia, CBBA"
          size="small"
          sx={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "0.8rem",
            fontWeight: "300",
            color: "#fff",
            opacity: "0.8",
            backgroundColor: "rgb(30, 29, 29)",
            borderRadius: "10px",
            padding: "3px 10px",
          }}
        />
      </Box>
      <Typography
        fontSize="0.8rem"
        fontFamily="Poppins, sans-serif"
        sx={{
          height: "140px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 40px",
          textAlign: "center",
        }}
      >
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s.
      </Typography>
      <Box
        sx={{
          height: "70px",
          width: "100%",
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          gap: "10px",
          background: "rgba(52, 51, 51, 0.2)",
        }}
      >
        <SocialIcon src={x} />
        <SocialIcon src={linkedin} />
        <SocialIcon src={facebook} />
      </Box>
    </Card>
  );
};

export default CardComponent;
