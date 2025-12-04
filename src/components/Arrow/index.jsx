import { IconButton } from "@mui/material";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";

export default function PurpleArrowButton() {
    return (
        <IconButton
            sx={{
                width: 36,
                height: 36,
                borderRadius: "12px",
                backgroundColor: "#8C748C", 
                color: "#ffffff",
                "&:hover": {
                    backgroundColor: "#7A647A",
                },
            }}
        >
            <KeyboardArrowRightRoundedIcon sx={{ fontSize: 24 }} />
        </IconButton>
    );
}
