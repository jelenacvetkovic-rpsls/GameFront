import React from 'react';
import GameBoard from './components/board/gameBoard';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({
    typography: {
        fontFamily: "'Permanent Marker', cursive",
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundImage: `url('/images/background.jpg')`,
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '100vh',
                    margin: 0,
                    padding: 0
                },
            },
        },
    },
});
const App = () => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
        <GameBoard />
    </ThemeProvider>
);

export default App;