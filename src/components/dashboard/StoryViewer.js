import React, { useState } from 'react';
import {
    Dialog,
    IconButton,
    Box,
    Typography,
    CircularProgress,
    Button
} from '@mui/material';
import { Close, ArrowBack, ArrowForward, Download } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import StoryCard from './StoryCard';
import { generateStory } from '../../services/api';

const StoryViewer = ({ open, onClose, period = 'this_month' }) => {
    const theme = useTheme();
    const [cards, setCards] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    React.useEffect(() => {
        if (open) {
            loadStory();
        }
    }, [open, period]);

    const loadStory = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await generateStory(period);
            setCards(data.cards || []);
            setCurrentIndex(0);
        } catch (err) {
            console.error('Error loading story:', err);
            setError('Failed to load story');
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleDownload = () => {
        // TODO: Implement download functionality
        alert('Download feature coming soon!');
    };

    if (!open) return null;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    background: 'transparent',
                    boxShadow: 'none',
                    overflow: 'visible'
                }
            }}
        >
            <Box sx={{ position: 'relative', p: 2 }}>
                {/* Close Button */}
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: -10,
                        right: -10,
                        bgcolor: 'white',
                        zIndex: 10,
                        '&:hover': { bgcolor: 'grey.200' }
                    }}
                >
                    <Close />
                </IconButton>

                {loading ? (
                    <Box sx={{
                        height: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: theme.glass.light,
                        borderRadius: 4
                    }}>
                        <CircularProgress />
                    </Box>
                ) : error ? (
                    <Box sx={{
                        height: 600,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: theme.glass.light,
                        borderRadius: 4,
                        p: 4
                    }}>
                        <Typography variant="h6" color="error" gutterBottom>
                            {error}
                        </Typography>
                        <Button onClick={loadStory} variant="contained" sx={{ mt: 2 }}>
                            Retry
                        </Button>
                    </Box>
                ) : cards.length > 0 ? (
                    <>
                        {/* Progress Indicators */}
                        <Box sx={{
                            display: 'flex',
                            gap: 1,
                            mb: 2,
                            justifyContent: 'center'
                        }}>
                            {cards.map((_, idx) => (
                                <Box
                                    key={idx}
                                    sx={{
                                        flex: 1,
                                        height: 4,
                                        bgcolor: idx === currentIndex ? 'white' : 'rgba(255,255,255,0.3)',
                                        borderRadius: 2,
                                        transition: 'all 0.3s'
                                    }}
                                />
                            ))}
                        </Box>

                        {/* Story Card */}
                        <AnimatePresence mode="wait">
                            <StoryCard
                                key={currentIndex}
                                card={cards[currentIndex]}
                                index={currentIndex}
                            />
                        </AnimatePresence>

                        {/* Navigation */}
                        <Box sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mt: 2
                        }}>
                            <IconButton
                                onClick={handlePrev}
                                disabled={currentIndex === 0}
                                sx={{
                                    bgcolor: 'white',
                                    '&:hover': { bgcolor: 'grey.200' }
                                }}
                            >
                                <ArrowBack />
                            </IconButton>

                            <Typography variant="body2" sx={{ color: 'white' }}>
                                {currentIndex + 1} / {cards.length}
                            </Typography>

                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <IconButton
                                    onClick={handleDownload}
                                    sx={{
                                        bgcolor: 'white',
                                        '&:hover': { bgcolor: 'grey.200' }
                                    }}
                                >
                                    <Download />
                                </IconButton>
                                <IconButton
                                    onClick={handleNext}
                                    disabled={currentIndex === cards.length - 1}
                                    sx={{
                                        bgcolor: 'white',
                                        '&:hover': { bgcolor: 'grey.200' }
                                    }}
                                >
                                    <ArrowForward />
                                </IconButton>
                            </Box>
                        </Box>
                    </>
                ) : (
                    <Box sx={{
                        height: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: theme.glass.light,
                        borderRadius: 4
                    }}>
                        <Typography variant="h6">
                            No stories available
                        </Typography>
                    </Box>
                )}
            </Box>
        </Dialog>
    );
};

export default StoryViewer;
