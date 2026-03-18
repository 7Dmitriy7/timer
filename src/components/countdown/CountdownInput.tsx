import React from 'react';
import{TextField, Slider} from '@mui/material';

interface CountProps {
    time:  number;
    setTime: (time: number) => void;
    disabled?: boolean;
}

export const CountInput: React.FC<CountProps> = React.memo( ({time, setTime, disabled}: CountProps )=> {
    const minutes = Math.floor(time / 60)
    const seconds = time % 60

    const handleMinutes = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(event.target.value) || 0;
        setTime(value * 60 + seconds)
    }

    const handleSeconds = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(event.target.value) || 0;
        setTime(minutes * 60 + value)
    }

    const handleSlider =  (_: Event, value: number | number[]) => {
        setTime(value as number);
    }

    return (
        <>
            <TextField
                size="small"
                label="Minutes"
                type="number"
                value={minutes}
                onChange={handleMinutes}
                disabled={disabled}
            />

            <TextField
                size="small"
                label="Seconds"
                type="number"
                value={seconds}
                onChange={handleSeconds}
                disabled={disabled}
            />
            <Slider
                size="small"
                value={time}
                min={0}
                max={3600}
                step={15}
                onChange={handleSlider}
                disabled={disabled}
            />
        </>
    )
})












