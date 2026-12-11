import styled from "styled-components";

import { Link } from "react-router-dom";


export const Container = styled.header`
    grid-area: header;

    width: 100%;
    height: 105px;

    border-bottom-width: 1px;
    border-bottom-style: solid;
    border-block-color: ${({ theme }) => theme.COLORS.BACKGROUND_700};

    display: flex;
    justify-content: space-between;
    align-items: center;

    padding: 0 80px;
`;

export const Profile = styled(Link)`
    display: flex;
    align-items: center;

    > img {
        height: 56px;
        width: 56px;

        border-radius: 50%;
    }

    > div {
        display: flex;
        flex-direction: column;
        margin-left: 16px;
        line-height: 24px;

        span {
            font-size: 14px;
            color: ${({ theme }) => theme.COLORS.GRAY_100};
        }

        strong {
            font-size: 18px;
            color: ${({ theme }) => theme.COLORS.WHITE};
        }
    }
`;

export const Logout = styled.div`
    color: ${({ theme }) => theme.COLORS.ORANGE};
    font-size:  24px;
`

