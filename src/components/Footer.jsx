import { Box, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        px: 2,
        paddingBottom: '30px',
        textAlign: "center",
        bgcolor:"#dcdcdc", color:"black",
        position: "static",
        bottom: 0,
        left:0,
        width: "100%",
        zIndex: 1300, 
      }}
    >   
     <Typography variant="body2">
        © {new Date().getFullYear()} Todo App | All Rights Reserved
      </Typography>
    </Box>
  );
}

export default Footer;
