import styled from 'styled-components'

export const Header = styled.header`
    display: flex;
    flex-direction: row;
    gap: 24px;
    padding: 0px;

    align-items: space-between;
    `

export const KnowProjectContainer = styled.div`
    display: flex;
    flex-direction: collumn;
    gap: 2px;

    h2 {
        font-family: Inter;
        font-weight: 500;
        line-height: 17px;
        font-size: 11px;
        color: var(--card-title-color);
    }

`