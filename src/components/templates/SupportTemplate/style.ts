import styled from "styled-components";

export const SupportContainer = styled.div`
    background-color: #0B0E14;
    min-height: 100vh;
`;

export const SupportHero = styled.section`
    height: 45vh;
    background: linear-gradient(rgba(11, 14, 20, 0.8), rgba(11, 14, 20, 0.8)), url('https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=2000');
    background-size: cover;
    background-position: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 0 20px;

    .badge {
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 2px;
        border: 1px solid #00DBE9;
        color: #00DBE9;
        padding: 4px 12px;
        border-radius: 2px;
        margin-bottom: 24px;
        font-weight: bold;
    }

    h1 {
        color: #fff;
        font-size: 48px;
        max-width: 800px;
        line-height: 1.2;
        margin-bottom: 40px;
    }

    .search-wrapper {
        width: 100%;
        max-width: 700px;
        position: relative;
        
        input {
            width: 100%;
            background-color: rgba(18, 33, 49, 0.8);
            border: 1px solid #ffffff10;
            padding: 20px 32px;
            border-radius: 4px;
            color: #fff;
            font-family: inherit;
            font-size: 16px;
            backdrop-filter: blur(8px);
            
            &::placeholder { color: #ffffff40; }
            &:focus { border-color: #00DBE9; outline: none; }
        }
    }
`;

export const SupportContent = styled.div`
    max-width: 1400px;
    margin: 0 auto;
    padding: 80px 40px;
    display: grid;
    grid-template-columns: 1fr 400px;
    gap: 48px;

    @media (max-width: 1100px) {
        grid-template-columns: 1fr;
    }
`;

export const SupportColumn = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
`;
