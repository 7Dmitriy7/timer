import styled from 'styled-components';
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    html, body, #root {
        height: 100%;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: sans-serif;
        background: linear-gradient(135deg, #58abe5, #1b796a);
       \
    }
`;

export const AppContainer = styled.div`
    display: flex;
    gap: 30px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    padding: 10px;
    min-height: 100vh;
    
`;

export const AppTimerBox = styled.div`
    background: linear-gradient(135deg, #81c3e3, #3da1a3);
    display: flex;
    gap: 10px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    //width: 350px;       
    height: 380px;      
    border: 2px solid #333;
    border-radius: 10px; 
    font-size: 2rem;
    width: 90%;
    max-width: 350px;
`;

export const AppCountDownBox = styled.div`
    background: linear-gradient(135deg, #81c3e3, #3da1a3);
    display: flex;
    gap: 10px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 380px;      
    border: 2px solid #333;
    border-radius: 8px; 
    padding: 10px;
    font-size: 2rem;
    width: 90%;           
    max-width: 330px;
`;
