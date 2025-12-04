import { Paper, Typography, Button, Box } from "@mui/material";
import { FONT_FAMILY } from "../../Config/font";


const IconMegaphone = (props) => (
  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 12v8a3 3 0 0 0 3 3h2l4 6v-6h4l10 4V8l-10 4H8a3 3 0 0 0-3 3Z"/>
  </svg>
);


const IconUsers = (props) => (
  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="9" r="4"/>
    <path d="M2 30c0-5 4-9 10-9s10 4 10 9"/>
    <circle cx="26" cy="11" r="4"/>
    <path d="M22 30c0-3.5 2-6.5 5-8"/>
  </svg>
);

const IconKeyboard = (props) => (
  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="10" width="30" height="16" rx="3"/>
    <path d="M8 15h1m4 0h1m4 0h1m4 0h1M8 20h12m4 0h1"/>
  </svg>
);

const IconLink = (props) => (
  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 18a5 5 0 0 1 5-5h4m-4 10h4a5 5 0 0 0 5-5"/>
    <path d="M14 22 22 14"/>
  </svg>
);



const IconImage = (props) => (
  <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="7" width="30" height="22" rx="4"/>
    <circle cx="12" cy="14" r="3"/>
    <path d="M3 24l7-5 6 4 8-6 9 7"/>
  </svg>
);



const IconRSVP = (props) => (
  <svg width="48" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="44" height="18" rx="4"/>
    <text x="24" y="15" fontSize="10" fill="currentColor" textAnchor="middle" fontFamily="sans-serif">RSVP</text>
  </svg>
);


export default function CustomizeCard() {
  return (
    <Paper
      sx={{
        mt: 3,
        py:2, 
        px: 3,
        bgcolor: "rgba(0,0,0,0.2)",
        borderRadius: "22px",
        border: "1px solid rgba(255,255,255,0.10)",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >

      <Box sx={{ position: "absolute", left: 30, top: 15, color: "rgba(255,255,255,0.6)" }}>
        <IconMegaphone />
      </Box>

      <Box sx={{ position: "absolute", left: 85, top: "28%", 
                    display: { xs: "none", sm: "none", md: "block" }, transform: "translateY(-50%)", color: "rgba(255,255,255,0.6)" }}>
        <IconUsers />
      </Box>

      <Box sx={{ position: "absolute", left: 30, top: 85, color: "rgba(255,255,255,0.6)" }}>
        <IconKeyboard />
      </Box>

      {/* RIGHT SIDE */}
      <Box sx={{ position: "absolute", right: 35, top: 15, color: "rgba(255,255,255,0.6)" }}>
        <IconLink />
      </Box>

      <Box sx={{ position: "absolute", right: 90, top: "30%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.6)" }}>
        <IconImage />
      </Box>

      <Box sx={{ position: "absolute", 
                    display: { xs: "none", sm: "none", md: "block" }, right: 28, top: 90, color: "rgba(255,255,255,0.6)" }}>
        <IconRSVP />
      </Box>

      <Typography variant="h6" sx={{ fontFamily:FONT_FAMILY.secondary, color: "white", fontWeight: 500, mb: 3 }}>
        Customize your<br />event your way
      </Typography>

      <Button
        fullWidth
        variant="contained"
        sx={{
          mt:4,
          bgcolor: "rgba(255,255,255,0.12)",
          color: "white",
          fontFamily:FONT_FAMILY.secondary,
          textTransform: "none",
          borderRadius: "12px",
          py: 1,
          fontSize: "1rem",
          "&:hover": { bgcolor: "rgba(255,255,255,0.18)" },
        }}
      >
        🎨 Customize
      </Button>
    </Paper>
  );
}
