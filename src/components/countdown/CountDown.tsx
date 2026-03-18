import React, { useCallback } from 'react';
import { useState, useEffect } from 'react';
import { Button, Typography, LinearProgress } from '@mui/material';
import { CountInput } from './CountdownInput';

export const CountDown = () => {
    const [timer, setTimer] = useState(0);
    const [enabled, setEnabled] = useState(false);
    const [initialTime  , setInitialTime  ] = useState(0);

    const playBeep = useCallback(() => {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = ctx.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
        oscillator.connect(ctx.destination);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.2);
    }, []);

    const triplePlay = useCallback(() => {
        playBeep(); // первый
        setTimeout(() => playBeep(), 300);
        setTimeout(() => playBeep(), 600);
    },[playBeep]);

    useEffect(() => {
        if (!enabled) return;
        const interval = setInterval(() => {
            setTimer(prevTime => {
                if (prevTime <= 0) {
                    clearInterval(interval);
                    setEnabled(false);
                    triplePlay();
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [enabled, triplePlay]);

    const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
    const seconds = (timer % 60).toString().padStart(2, '0');
    const formatTime = `${minutes}:${seconds}`
    let progress: number

    const handleTimer = () => {
      if (!enabled && timer > 0) {
          setInitialTime(timer);
      }
      setEnabled(prevTime => !prevTime);
    };

    if (initialTime > 0 ) {
        progress = ((initialTime - timer) / initialTime) * 100;
    } else {
        progress = 0
    }

    const handleReset = useCallback( () => {
        setTimer(0);
    },[] );

    return (
        <>
            <div>CountDown</div>
            <Typography variant='h3'>{formatTime}</Typography>
            <LinearProgress variant='determinate' value={progress} sx={{ width: '100%', marginY: 1 }} />
            <Button variant='contained' color='primary' onClick={handleTimer}>
                {enabled ? 'Stop' : 'Start'}
            </Button>
            <Button variant='contained' color='primary' onClick={handleReset}>
                Reset
            </Button>
            <CountInput time={timer} setTime={setTimer} disabled={enabled} />
        </>
    );
};