import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  padding: 1rem;

  @media (min-width: 768px) {
    padding: 1.5rem;
  }
`;
