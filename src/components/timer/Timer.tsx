import React, {useState, useEffect} from 'react';
import { Button } from '@mui/material';
import { Typography } from '@mui/material';

export const Timer =  () => {
    const [enabled, setEnabled] = useState(false);
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        if (!enabled) return;
        const timeout = setInterval(() => setTimer(timer => timer + 10), 10);
        return () => clearInterval(timeout);
    }, [enabled]);

    const handleTimer =() => {
        setEnabled(prev => !prev);
    };

    const handleReset = () => {
        setTimer(0);
    };


    const minutes = Math.floor((timer % 3600000) / 60000).toString().padStart(2, '0');
    const seconds = Math.floor((timer % 60000) / 1000).toString().padStart(2, '0');
    const ms = Math.floor((timer % 1000) / 10).toString().padStart(2, '0');
    const formatTimer = `${minutes}:${seconds}:${ms}`

    return (
        <>
            <div>Timer</div>
            <Typography variant='h3'>{formatTimer}</Typography>
            <Button variant='contained' color='primary' onClick={handleTimer}>
                {enabled ? 'Stop' : 'Start'}
            </Button>
            <Button variant='contained' color='primary' onClick={handleReset}>
                Reset
            </Button>
        </>
    );
}

