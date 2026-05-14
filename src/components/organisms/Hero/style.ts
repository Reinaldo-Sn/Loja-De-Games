import styled from "styled-components"

export const HeroContainer = styled.div`
    position: relative;
    display: flex;
    align-items: flex-end;
    padding: 0 40px 40px 40px;
    overflow: hidden;
    height: 70vh;

    .swiper {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
    }

    .swiper-slide {
        width: 100%;
        height: 100%;
    }

    .swiper-pagination {
        z-index: 20;
        bottom: 20px;
    }

    .swiper-pagination-bullet {
        width: 10px;
        height: 10px;
        background: #fff;
        opacity: 0.5;
    }

    .swiper-pagination-bullet-active {
        background: #00DBE9;
        opacity: 1;
    }
`

export const SlideBackground = styled.div<{ $image: string }>`
    width: 100%;
    height: 100%;
    background-image: url(${({ $image }) => $image});
    background-size: cover;
    background-position: center;
`

export const CardHero = styled.div`
    position: absolute;
    bottom: 40px;
    left: 40px;
    z-index: 10;
    width: 600px;
    padding: 40px;
    background: rgba(11, 14, 20, 0.8);
    backdrop-filter: blur(8px);
    border: 1px solid #ffffff10;
    border-left: 4px solid #00DBE9;
    border-radius: 8px;

    h2 {
        font-size: 44px;
        color: #fff;
        line-height: 1.1;
        margin: 16px 0;
        text-transform: uppercase;
        
        span {
            display: block;
            background: linear-gradient(90deg, #00DBE9, #DCB8FF);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
    }

    p {
        color: #ffffffd0;
        font-size: 14px;
        line-height: 1.6;
        margin-bottom: 32px;
    }

    .hero-actions {
        display: flex;
        gap: 16px;
    }
`
