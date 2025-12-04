import React, { useState } from 'react';
import {
    Box,
    TextField,
    Button,
    Card,
    Typography,
    IconButton,
    InputAdornment,
    Chip,
    Stack,
    AppBar,
    Toolbar,
} from '@mui/material';
import { FONT_FAMILY } from '../../Config/font';
import PurpleArrowButton from '../Arrow';
import CustomizeCard from '../CustomizeCard';

export default function EventCreator() {
    const [eventData, setEventData] = useState({
        phone: '',
        dateTime: '',
        location: '',
        cost: '',
        description: '',
    });

    const defaultBackgrounds = [
        'linear-gradient(175deg, #d097b8 0%, #544e7a 100%)',
        'linear-gradient(175deg, #911b3eff 0%, #060f0fff 100%)',
        'linear-gradient(175deg, #30cfd0 0%, #330867 100%)',
    ];

    const [backgrounds, setBackgrounds] = useState(defaultBackgrounds);
    const [currentBg, setCurrentBg] = useState(0);
    const [uploadedImage, setUploadedImage] = useState(null);

    const handleChange = (field) => (event) => {
        setEventData({ ...eventData, [field]: event.target.value });
    };

    const extractColorsFromImage = (imageFile) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);

                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const pixels = imageData.data;
                const colorMap = {};

                // Sample every 10th pixel for performance
                for (let i = 0; i < pixels.length; i += 40) {
                    const r = pixels[i];
                    const g = pixels[i + 1];
                    const b = pixels[i + 2];
                    const key = `${r},${g},${b}`;
                    colorMap[key] = (colorMap[key] || 0) + 1;
                }

                // Get top colors
                const sortedColors = Object.entries(colorMap)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 10)
                    .map(([rgb]) => {
                        const [r, g, b] = rgb.split(',').map(Number);
                        return { r, g, b };
                    });

                // Find two distinct colors for gradient
                const color1 = sortedColors[0];
                let color2 = sortedColors[1];

                // Ensure colors are distinct enough
                for (let i = 1; i < sortedColors.length; i++) {
                    const diff = Math.abs(sortedColors[i].r - color1.r) +
                        Math.abs(sortedColors[i].g - color1.g) +
                        Math.abs(sortedColors[i].b - color1.b);
                    if (diff > 100) {
                        color2 = sortedColors[i];
                        break;
                    }
                }

                const hex1 = `#${((1 << 24) + (color1.r << 16) + (color1.g << 8) + color1.b).toString(16).slice(1)}`;
                const hex2 = `#${((1 << 24) + (color2.r << 16) + (color2.g << 8) + color2.b).toString(16).slice(1)}`;

                resolve(`linear-gradient(175deg, ${hex1} 0%, ${hex2} 100%)`);
            };

            img.onerror = reject;
            img.src = URL.createObjectURL(imageFile);
        });
    };

    const handleImageUpload = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            // Create preview URL for the uploaded image
            const imageUrl = URL.createObjectURL(file);
            setUploadedImage(imageUrl);

            // Extract colors and update background
            const newGradient = await extractColorsFromImage(file);
            setBackgrounds([...backgrounds, newGradient]);
            setCurrentBg(backgrounds.length);
        } catch (error) {
            console.error('Error processing image:', error);
            alert('Failed to process image. Please try another one.');
        }
    };

    const changeBackground = () => {
        document.getElementById('background-image-upload')?.click();
    };

    const handleSubmit = () => {
        console.log('Event data:', eventData);
        alert('Event created successfully!');
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: backgrounds[currentBg],
                transition: 'background 0.5s ease',
                position: 'relative',
            }}
        >
            {/* Navigation Bar - Shows after image upload */}
            {uploadedImage && (
                <AppBar
                    position="sticky"
                    elevation={0}
                    sx={{
                        background: 'rgba(0,0,0,0.1)',
                        backdropFilter: 'blur(20px)',
                        borderBottom: '1px solid rgba(255,255,255,0.15)',
                    }}
                >
                    <Toolbar sx={{ justifyContent: 'space-between', py: 1.5, px: { xs: 2, md: 6 } }}>
                        <Stack direction="row" spacing={5} alignItems="center">
                            <Typography
                                sx={{
                                    color: 'white',
                                    fontFamily: FONT_FAMILY.secondary,
                                    fontSize: '1.4rem',
                                    fontWeight: 400,
                                    letterSpacing: '0.5px',
                                }}
                            >
                                let's hang
                            </Typography>
                            <Stack direction="row" spacing={4} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
                                <Button
                                    sx={{
                                        color: 'white',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontWeight: 400,
                                        '&:hover': {
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                        },
                                    }}
                                >
                                    Home
                                </Button>
                                <Button
                                    sx={{
                                        color: 'white',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontWeight: 400,
                                        '&:hover': {
                                            bgcolor: 'rgba(255,255,255,0.1)',
                                        },
                                    }}
                                >
                                    Events
                                </Button>
                            </Stack>
                        </Stack>
                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.25)',
                                color: 'white',
                                textTransform: 'none',
                                fontSize: '1rem',
                                fontFamily: FONT_FAMILY.secondary,
                                borderRadius: '8px',
                                px: 3,
                                py: 1,
                                fontWeight: 500,
                                boxShadow: 'none',
                                '&:hover': {
                                    bgcolor: 'rgba(255,255,255,0.35)',
                                    boxShadow: 'none',
                                },
                            }}
                        >
                            Sign in
                        </Button>
                    </Toolbar>
                </AppBar>
            )}

            <Box sx={{ p: { xs: 2, md: 4 } }}>
                <Box
                    sx={{
                        maxWidth: 1200,
                        width: '100%',
                        margin: '0 auto',
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' },
                        gap: 4,
                    }}
                >
                    <Box>
                        {!uploadedImage && (
                            <Typography
                                variant="h4"
                                sx={{
                                    color: 'white',
                                    fontFamily: FONT_FAMILY.secondary,
                                    fontWeight: 300,
                                    mb: 3,
                                    fontSize: '2rem',
                                    letterSpacing: '0.5px',
                                }}
                            >
                                let's hang
                            </Typography>
                        )}

                        <Card
                            sx={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                                minHeight: 450,
                                bgcolor: uploadedImage ? 'transparent' : 'rgba(255,255,255,0.1)',
                            }}
                        >
                            {uploadedImage ? (
                                <Box
                                    component='img'
                                    src={uploadedImage}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            ) : (
                                <Typography
                                    sx={{
                                        color: 'white',
                                        opacity: 0.5,
                                        textAlign: 'center',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontSize: '1rem',
                                    }}
                                >
                                    Upload an image to see preview
                                </Typography>
                            )}
                        </Card>

                        <Button
                            fullWidth
                            onClick={changeBackground}
                            sx={{
                                mt: 2,
                                bgcolor: 'rgba(255,255,255,0.15)',
                                color: 'white',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '12px',
                                py: 1.5,
                                textTransform: 'none',
                                fontSize: '1rem',
                                fontFamily: FONT_FAMILY.secondary,
                                fontWeight: 400,
                                '&:hover': {
                                    bgcolor: 'rgba(255,255,255,0.25)',
                                },
                            }}
                        >
                            🖼️ Upload image for background
                        </Button>
                        <input
                            id="background-image-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            style={{ display: 'none' }}
                        />
                    </Box>

                    <Box sx={{ mt: { xs: 2, md: 0 } }}>
                        <Typography
                            sx={{
                                color: 'white',
                                fontFamily: FONT_FAMILY.secondary,
                                mt: { xs: 2, md: 0 },
                                mb: 3,
                                fontWeight: 600,
                                fontSize: { xs: '1.75rem', md: '2.25rem' },
                                letterSpacing: '0.5px',
                            }}
                        >
                            Name your event
                        </Typography>

                        <Stack spacing={2} sx={{ mb: 3 }}>
                            <TextField
                                fullWidth
                                placeholder="Enter phone number to save the draft"
                                value={eventData.phone}
                                onChange={handleChange('phone')}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Box sx={{ fontSize: '22px', display: 'flex', alignItems: 'center', ml: 0.5 }}>💾</Box>
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton size="small">
                                                <PurpleArrowButton />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'rgba(122, 96, 117, 0.85)',
                                        color: 'white',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontSize: '1rem',
                                        border: '1px solid rgba(255,255,255,0.25)',
                                        borderRadius: '12px',
                                        py: 0.5,
                                        '& fieldset': { border: 'none' },
                                    },
                                    '& .MuiOutlinedInput-input': {
                                        '&::placeholder': {
                                            color: 'rgba(255,255,255,0.65)',
                                            opacity: 1,
                                        },
                                    },
                                }}
                            />
                        </Stack>

                        <Stack spacing={2}>
                            <TextField
                                fullWidth
                                placeholder="Date & Time"
                                value={eventData.dateTime}
                                onChange={handleChange('dateTime')}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Box sx={{ fontSize: '22px', display: 'flex', alignItems: 'center', ml: 0.5 }}>📅</Box>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'rgba(0,0,0,0.25)',
                                        color: 'white',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontSize: '1rem',
                                        border: '1px solid rgba(255,255,255,0.25)',
                                        borderRadius: '12px',
                                        py: 0.5,
                                        '& fieldset': { border: 'none' },
                                    },
                                    '& .MuiOutlinedInput-input': {
                                        '&::placeholder': {
                                            color: 'rgba(255,255,255,0.65)',
                                            opacity: 1,
                                        },
                                    },
                                }}
                            />
                            <TextField
                                fullWidth
                                placeholder="Location"
                                value={eventData.location}
                                onChange={handleChange('location')}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Box sx={{ fontSize: '22px', display: 'flex', alignItems: 'center', ml: 0.5 }}>📍</Box>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'rgba(0,0,0,0.25)',
                                        color: 'white',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontSize: '1rem',
                                        border: '1px solid rgba(255,255,255,0.25)',
                                        borderRadius: '12px',
                                        py: 0.5,
                                        '& fieldset': { border: 'none' },
                                    },
                                    '& .MuiOutlinedInput-input': {
                                        '&::placeholder': {
                                            color: 'rgba(255,255,255,0.65)',
                                            opacity: 1,
                                        },
                                    },
                                }}
                            />
                            <TextField
                                fullWidth
                                placeholder="Cost"
                                value={eventData.cost}
                                onChange={handleChange('cost')}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Box sx={{ fontSize: '22px', display: 'flex', alignItems: 'center', ml: 0.5 }}>💵</Box>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'rgba(0,0,0,0.25)',
                                        color: 'white',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontSize: '1rem',
                                        border: '1px solid rgba(255,255,255,0.25)',
                                        borderRadius: '12px',
                                        py: 0.5,
                                        '& fieldset': { border: 'none' },
                                    },
                                    '& .MuiOutlinedInput-input': {
                                        '&::placeholder': {
                                            color: 'rgba(255,255,255,0.65)',
                                            opacity: 1,
                                        },
                                    },
                                }}
                            />
                        </Stack>

                        <Stack spacing={2} sx={{ mt: 2 }}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                placeholder="Describe your event"
                                value={eventData.description}
                                onChange={handleChange('description')}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'rgba(0,0,0,0.25)',
                                        color: 'white',
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontSize: '1rem',
                                        borderRadius: '12px',
                                        border: '1px solid rgba(255,255,255,0.25)',
                                        '& fieldset': { border: 'none' },
                                    },
                                    '& .MuiOutlinedInput-input': {
                                        '&::placeholder': {
                                            color: 'rgba(255,255,255,0.65)',
                                            opacity: 1,
                                        },
                                    },
                                }}
                            />

                            <Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ gap: 1 }}>
                                <Chip
                                    label="➕ Capacity"
                                    sx={{
                                        px: 2,
                                        py: 2.5,
                                        borderRadius: "12px",
                                        bgcolor: "rgba(255,255,255,0.2)",
                                        color: "white",
                                        fontSize: "0.95rem",
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontWeight: 400,
                                    }}
                                />

                                <Chip
                                    label="➕ Photo gallery"
                                    sx={{
                                        px: 2,
                                        py: 2.5,
                                        borderRadius: "12px",
                                        bgcolor: "rgba(255,255,255,0.2)",
                                        color: "white",
                                        fontSize: "0.95rem",
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontWeight: 400,
                                    }}
                                />

                                <Chip
                                    label="➕ Links"
                                    sx={{
                                        px: 2,
                                        py: 2.5,
                                        borderRadius: "12px",
                                        bgcolor: "rgba(255,255,255,0.2)",
                                        color: "white",
                                        fontSize: "0.95rem",
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontWeight: 400,
                                    }}
                                />

                                <Chip
                                    label="Show more"
                                    sx={{
                                        px: 2,
                                        py: 2.5,
                                        borderRadius: "12px",
                                        color: "rgba(255,255,255,0.6)",
                                        fontSize: "0.95rem",
                                        fontFamily: FONT_FAMILY.secondary,
                                        fontWeight: 400,
                                    }}
                                />
                            </Stack>
                        </Stack>

                        <CustomizeCard />

                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            sx={{
                                mt: 3,
                                bgcolor: 'rgba(101, 98, 152, 0.9)',
                                color: 'white',
                                borderRadius: '12px',
                                py: 2,
                                textTransform: 'none',
                                fontSize: '1.1rem',
                                fontFamily: FONT_FAMILY.secondary,
                                fontWeight: 600,
                                boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                                '&:hover': {
                                    bgcolor: 'rgba(84, 83, 92, 0.95)',
                                },
                            }}
                        >
                            🚀 Go live
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}