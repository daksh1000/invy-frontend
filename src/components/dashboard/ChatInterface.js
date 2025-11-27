import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Paper,
    TextField,
    IconButton,
    Typography,
    CircularProgress,
    Chip,
    Fade,
    Slide
} from '@mui/material';
import { Send, SmartToy, Person, Close } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import { sendChatMessage } from '../../services/api';

const ChatInterface = ({ open, onClose }) => {
    const theme = useTheme();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const suggestedQuestions = [
        "How much did I spend last month?",
        "Show me unpaid invoices",
        "What's my biggest expense?",
        "How many invoices do I have?"
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput('');

        // Add user message to chat
        const newMessages = [...messages, { role: 'user', content: userMessage }];
        setMessages(newMessages);
        setLoading(true);

        try {
            const response = await sendChatMessage(userMessage, newMessages);
            setMessages([...newMessages, { role: 'assistant', content: response.message }]);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages([...newMessages, {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.'
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleSuggestedQuestion = (question) => {
        setInput(question);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    if (!open) return null;

    return (
        <Slide direction="up" in={open} mountOnEnter unmountOnExit>
            <Paper
                elevation={8}
                sx={{
                    position: 'fixed',
                    bottom: 90,
                    right: 24,
                    width: { xs: 'calc(100% - 48px)', sm: 400 },
                    height: 600,
                    display: 'flex',
                    flexDirection: 'column',
                    ...theme.glass.medium,
                    borderRadius: 4,
                    overflow: 'hidden',
                    zIndex: 1300,
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        p: 2,
                        background: theme.gradients.primary,
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <SmartToy />
                        <Typography variant="h6" fontWeight="bold">
                            Finance Assistant
                        </Typography>
                    </Box>
                    <IconButton size="small" onClick={onClose} sx={{ color: 'white' }}>
                        <Close />
                    </IconButton>
                </Box>

                {/* Messages */}
                <Box
                    sx={{
                        flex: 1,
                        overflowY: 'auto',
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                    }}
                >
                    {messages.length === 0 && (
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <SmartToy sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                            <Typography variant="h6" color="text.primary" gutterBottom>
                                Ask me anything!
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                I can help you understand your invoices and spending
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                {suggestedQuestions.map((question, idx) => (
                                    <Chip
                                        key={idx}
                                        label={question}
                                        onClick={() => handleSuggestedQuestion(question)}
                                        sx={{
                                            cursor: 'pointer',
                                            '&:hover': {
                                                background: theme.gradients.primary,
                                                color: 'white',
                                            },
                                        }}
                                    />
                                ))}
                            </Box>
                        </Box>
                    )}

                    <AnimatePresence>
                        {messages.map((msg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        gap: 1,
                                        alignItems: 'flex-start',
                                        flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: '50%',
                                            background: msg.role === 'user'
                                                ? theme.gradients.success
                                                : theme.gradients.primary,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {msg.role === 'user' ? (
                                            <Person sx={{ fontSize: 18, color: 'white' }} />
                                        ) : (
                                            <SmartToy sx={{ fontSize: 18, color: 'white' }} />
                                        )}
                                    </Box>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 2,
                                            maxWidth: '75%',
                                            background: msg.role === 'user'
                                                ? theme.gradients.success
                                                : theme.glass.light,
                                            color: msg.role === 'user' ? 'white' : 'text.primary',
                                            borderRadius: 2,
                                        }}
                                    >
                                        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                                            {msg.content}
                                        </Typography>
                                    </Paper>
                                </Box>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {loading && (
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                            <Box
                                sx={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: '50%',
                                    background: theme.gradients.primary,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <SmartToy sx={{ fontSize: 18, color: 'white' }} />
                            </Box>
                            <Paper elevation={0} sx={{ p: 2, ...theme.glass.light }}>
                                <CircularProgress size={20} />
                            </Paper>
                        </Box>
                    )}

                    <div ref={messagesEndRef} />
                </Box>

                {/* Input */}
                <Box
                    sx={{
                        p: 2,
                        borderTop: '1px solid',
                        borderColor: 'divider',
                        background: theme.glass.light,
                    }}
                >
                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <TextField
                            fullWidth
                            placeholder="Ask about your invoices..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={loading}
                            size="small"
                            multiline
                            maxRows={3}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 3,
                                },
                            }}
                        />
                        <IconButton
                            onClick={handleSend}
                            disabled={!input.trim() || loading}
                            sx={{
                                background: theme.gradients.primary,
                                color: 'white',
                                '&:hover': {
                                    background: theme.gradients.primary,
                                    opacity: 0.9,
                                },
                                '&:disabled': {
                                    background: 'grey.300',
                                },
                            }}
                        >
                            <Send />
                        </IconButton>
                    </Box>
                </Box>
            </Paper>
        </Slide>
    );
};

export default ChatInterface;
