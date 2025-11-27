import React from 'react';
import { Fab, Badge } from '@mui/material';
import { Chat } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';

const ChatButton = ({ onClick, hasUnread = false }) => {
    const theme = useTheme();

    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                zIndex: 1200,
            }}
        >
            <Badge color="error" variant="dot" invisible={!hasUnread}>
                <Fab
                    color="primary"
                    onClick={onClick}
                    sx={{
                        background: theme.gradients.primary,
                        boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
                        '&:hover': {
                            background: theme.gradients.primary,
                            boxShadow: '0 12px 48px rgba(102, 126, 234, 0.6)',
                        },
                    }}
                >
                    <Chat />
                </Fab>
            </Badge>
        </motion.div>
    );
};

export default ChatButton;
