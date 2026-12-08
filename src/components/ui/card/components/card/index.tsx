import styled from 'styled-components'
import type { ReactNode } from 'react'

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999;

  display: flex;
  justify-content: center;
  align-items: center;

  background-color: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
`;

// 2ª const: O seu card de 960x752 com suporte ao seu [data-theme]
const CardContainer = styled.div`
  width: 960px;
  max-width: 95vw;
  height: 752px;
  max-height: 90vh;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 32px;
  border-radius: 16px;

  /* Puxa as variáveis do [data-theme="light"] ou [data-theme="dark"] do site */
  background-color: var(--card-background-color);
  border: 1px solid var(--card-border-color);
`;

type CardOpenComponentProps = {
  onFechar: () => void;
  children?: ReactNode;
};

export function CardOpenComponent({ onFechar, children = <h1>Olá</h1> }: CardOpenComponentProps) {
  return (
    <Overlay onClick={onFechar}>
      <CardContainer onClick={(e) => e.stopPropagation()}>
        {children}
      </CardContainer>
    </Overlay>
  );
}
