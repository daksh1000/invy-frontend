import React from 'react';
import { Container } from '@mui/material';

/**
 * Consistent page container wrapper
 */
const PageContainer = ({ children, maxWidth = 'lg', sx = {} }) => {
    return (
        <Container
            maxWidth={maxWidth}
            sx={{ py: 4, flexGrow: 1, ...sx }}
        >
            {children}
        </Container>
    );
};

export default PageContainer;
