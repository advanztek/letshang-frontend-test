import React, { useState } from 'react';
import {
  Button,
  Container,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Avatar
} from '@mui/material';
import {
  Search,
  Close,
  ArrowForward
} from '@mui/icons-material';



export const HeroSection = () => {
    const [searchValue, setSearchValue] = useState('');
    const services = ['Web Design', 'Logo Design', 'Video Editing', 'Marketing'];

    return (
        <Box
            sx={{
                background: 'linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%)',
                py: { xs: 6, md: 10 },
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gap: 6,
                        alignItems: 'center'
                    }}
                >
                    {/* Left Content */}
                    <Box sx={{ zIndex: 2 }}>
                        <Typography
                            variant="h1"
                            sx={{
                                fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4.5rem' },
                                fontWeight: 800,
                                color: '#1e3a8a',
                                lineHeight: 1.2,
                                mb: 3
                            }}
                        >
                            Perfect Service
                            <br />
                            for Your Business.
                        </Typography>

                        <Button
                            variant="outlined"
                            endIcon={<ArrowForward />}
                            sx={{
                                borderColor: '#fbbf24',
                                color: '#f59e0b',
                                fontSize: '1rem',
                                px: 3,
                                py: 1.5,
                                borderRadius: 2,
                                mb: 4,
                                textTransform: 'none',
                                fontWeight: 600,
                                '&:hover': {
                                    borderColor: '#f59e0b',
                                    backgroundColor: 'rgba(251, 191, 36, 0.1)'
                                }
                            }}
                        >
                            Explore BMG
                        </Button>

                        {/* Testimonial */}
                        <Box
                            sx={{
                                p: 3,
                                backgroundColor: 'white',
                                borderRadius: 3,
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                mb: 4
                            }}
                        >
                            <Typography
                                sx={{
                                    fontStyle: 'italic',
                                    color: '#374151',
                                    mb: 2,
                                    fontSize: '0.95rem',
                                    lineHeight: 1.6
                                }}
                            >
                                "Viverra viverra nibh enim et aliquam, enim. Tempor, sit mus viverra orci dui
                                consequat turpis scelerisque faucibus."
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar
                                    src="/api/placeholder/40/40"
                                    sx={{ width: 48, height: 48 }}
                                />
                                <Box>
                                    <Typography sx={{ fontWeight: 600, color: '#1f2937' }}>
                                        Rwanda Melflor
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.85rem', color: '#6b7280' }}>
                                        zerowaste.com
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        {/* Search Bar */}
                        <TextField
                            fullWidth
                            placeholder="search for services"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{ color: '#9ca3af' }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <Button
                                            variant="contained"
                                            sx={{
                                                backgroundColor: '#fbbf24',
                                                color: 'white',
                                                px: 4,
                                                py: 1.2,
                                                borderRadius: 2,
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                '&:hover': {
                                                    backgroundColor: '#f59e0b'
                                                }
                                            }}
                                        >
                                            Search
                                        </Button>
                                    </InputAdornment>
                                )
                            }}
                            sx={{
                                mb: 2,
                                '& .MuiOutlinedInput-root': {
                                    backgroundColor: 'white',
                                    borderRadius: 3,
                                    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                                    '& fieldset': { border: 'none' },
                                    pr: 1
                                }
                            }}
                        />

                        {/* Service Tags */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                            {services.map((service) => (
                                <Chip
                                    key={service}
                                    label={service}
                                    onDelete={() => { }}
                                    deleteIcon={<Close sx={{ fontSize: '1rem' }} />}
                                    sx={{
                                        backgroundColor: 'white',
                                        border: '1px solid #e5e7eb',
                                        fontWeight: 500,
                                        '&:hover': {
                                            backgroundColor: '#f9fafb'
                                        }
                                    }}
                                />
                            ))}
                        </Box>

                        {/* Rating */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                flexWrap: 'wrap'
                            }}
                        >
                            <Typography sx={{ fontWeight: 600, color: '#1f2937' }}>
                                Rated 5/5 based on Customer Reviews
                            </Typography>
                            <Typography sx={{ color: '#6b7280', fontSize: '0.9rem' }}>
                                Trusted by 25,000+ Brands
                            </Typography>
                        </Box>
                    </Box>

                    {/* Right Image Section */}
                    <Box
                        sx={{
                            position: 'relative',
                            display: { xs: 'none', md: 'block' }
                        }}
                    >
                        <Box
                            sx={{
                                position: 'relative',
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: '-10%',
                                    right: '-10%',
                                    width: '120%',
                                    height: '120%',
                                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                                    borderRadius: '50%',
                                    opacity: 0.1,
                                    zIndex: 0
                                }
                            }}
                        >
                            <img
                                src="/api/placeholder/600/700"
                                alt="Business Services"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    position: 'relative',
                                    zIndex: 1,
                                    borderRadius: '24px',
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};
