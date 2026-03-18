import React from 'react';
import {Timer} from './components/timer';
import { CountDown } from './components/countdown';
import { AppContainer, AppCountDownBox, AppTimerBox, GlobalStyle } from './components/AppStyles/App.styles';

function App() {
    return (
        <>
        <GlobalStyle />
        <AppContainer>
            <AppTimerBox>
                <Timer />
            </AppTimerBox>
            <AppCountDownBox>
                <CountDown />
            </AppCountDownBox>
        </AppContainer>
        </>
    );
}


export default App;
