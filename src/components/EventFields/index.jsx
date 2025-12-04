import { Box, Stack, Typography, TextField } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import { FONT_FAMILY } from "../../Config/font";

export default function EventFields() {
    return (
        <Box
            sx={{
                p: 3,
                borderRadius: "13px",
                backgroundColor: "#7a6075",
                color: "white",
                border: "1px solid rgba(255,255,255,0.3)",
            }}
        >
            <Stack spacing={3}>

                <FieldRow
                    icon={<CalendarMonthIcon sx={{ width: 22, height: 22 }} />}
                    label="Date and time"
                />

                <FieldRow
                    icon={
                        <LocationOnIcon sx={{ width: 22, height: 22, color: "#ff7b7b" }} />
                    }
                    label="Location"
                />

                <FieldRow
                    icon={<AttachMoneyIcon sx={{ width: 22, height: 22 }} />}
                    label="Cost per person"
                />

            </Stack>
        </Box>
    );
}

function FieldRow({ icon, label }) {
    return (
        <Box>
            <Stack direction="row" spacing={0} alignItems="center" sx={{ }}>
                {icon}
                <Typography sx={{fontFamily:FONT_FAMILY.secondary, fontSize: 15, opacity: 0.9 }}>{label}</Typography>
            </Stack>

            <TextField
                variant="standard"
                fullWidth
                InputProps={{
                    disableUnderline: false,
                    sx: {
                        color: "white",
                        "&:before": {
                            borderBottom: "1px solid rgba(255,255,255,0.4)", 
                        },
                        "&:after": {
                            borderBottom: "2px solid white",
                        },
                    },
                }}
            />
        </Box>
    );
}
