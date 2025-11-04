import styled from "styled-components";

interface TitleProps {
  themeMode: "light" | "dark";
}

export const TitleOfTournaments = styled.p<TitleProps>`
  font-weight: 600; /* font-semibold */
  font-size: clamp(14px, 2vw, 20px); /* text-[clamp(14px,2vw,20px)] */
  color: ${(props) => (props.themeMode === "light" ? "#1f2937" : "#ffffff")}; /* text-gray-800 або text-white */
`;
