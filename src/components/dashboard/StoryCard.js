import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';

const StoryCard = ({ card, index }) => {
    const theme = useTheme();

    const getGradient = (type) => {
        switch (type) {
            case 'summary':
                return theme.gradients.primary;
            case 'top_expense':
                return theme.gradients.error;
            case 'top_vendor':
                return theme.gradients.info;
            case 'payment_status':
                return card.data.allPaid ? theme.gradients.success : theme.gradients.warning;
            case 'comparison':
                return card.data.changeDirection === 'up' ? theme.gradients.error : theme.gradients.success;
            default:
                return theme.gradients.primary;
        }
    };

    const renderCardContent = () => {
        switch (card.type) {
            case 'summary':
                return (
                    <>
                        <Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>
                            ${card.data.total}
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 1 }}>
                            {card.data.count} invoice{card.data.count !== 1 ? 's' : ''}
                        </Typography>
                        {card.data.change > 0 && (
                            <Typography variant="h5" fontWeight="bold">
                                {card.data.changeDirection === 'up' ? '📈' : '📉'} {card.data.change}%
                            </Typography>
                        )}
                        <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                            vs {card.data.previousPeriod}
                        </Typography>
                    </>
                );

            case 'top_expense':
                return (
                    <>
                        <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                            {card.data.company}
                        </Typography>
                        <Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>
                            ${card.data.amount}
                        </Typography>
                        <Typography variant="body1">
                            {card.data.invoiceNumber}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                            Paid: {card.data.date}
                        </Typography>
                    </>
                );

            case 'top_vendor':
                return (
                    <>
                        <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                            {card.data.company}
                        </Typography>
                        <Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>
                            ${card.data.total}
                        </Typography>
                        <Typography variant="body1">
                            {card.data.count} invoice{card.data.count !== 1 ? 's' : ''}
                        </Typography>
                    </>
                );

            case 'payment_status':
                return (
                    <>
                        {card.data.allPaid ? (
                            <>
                                <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                                    All invoices paid!
                                </Typography>
                                <Typography variant="h6">
                                    {card.data.paidCount} invoice{card.data.paidCount !== 1 ? 's' : ''}
                                </Typography>
                            </>
                        ) : (
                            <>
                                <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
                                    Paid: {card.data.paidCount}
                                </Typography>
                                <Typography variant="h5" fontWeight="bold">
                                    Unpaid: {card.data.unpaidCount}
                                </Typography>
                            </>
                        )}
                    </>
                );

            case 'comparison':
                return (
                    <>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            {card.data.period}
                        </Typography>
                        <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                            {card.data.changeDirection === 'up' ? '+' : ''}{card.data.change}%
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                            Current: ${card.data.current}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            Previous: ${card.data.previous}
                        </Typography>
                    </>
                );

            default:
                return null;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            style={{ height: '100%' }}
        >
            <Paper
                elevation={0}
                sx={{
                    height: '600px',
                    background: getGradient(card.type),
                    color: 'white',
                    borderRadius: 4,
                    p: 4,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Typography variant="h1" sx={{ fontSize: '80px', mb: 2 }}>
                    {card.emoji}
                </Typography>
                <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
                    {card.title}
                </Typography>
                {renderCardContent()}
            </Paper>
        </motion.div>
    );
};

export default StoryCard;
