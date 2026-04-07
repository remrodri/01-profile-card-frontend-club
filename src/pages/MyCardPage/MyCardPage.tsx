import { Box } from "@mui/material";
import background from "../../assets/background-page.webp";
import CardComponent from "../../components/MyCard/CardComponent";

const MyCardPage = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url(${background})`,
        height: "100vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CardComponent />
    </Box>
  );
};

export default MyCardPage;
