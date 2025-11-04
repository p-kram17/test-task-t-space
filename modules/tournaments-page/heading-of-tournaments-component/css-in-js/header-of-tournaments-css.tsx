import styled from "styled-components";

export const HeaderOfTournaments = styled.header`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem; /* mb-6 */
  padding-left: 1rem;   /* px-4 */
  padding-right: 1rem;

  @media(min-width: 640px) {
    padding-left: 1.5rem; /* sm:px-6 */
    padding-right: 1.5rem;
  }
  @media(min-width: 1024px) {
    padding-left: 0; /* lg:px-0 */
    padding-right: 0;
  }
`;
