import styled from "@emotion/styled";

const Button = styled.button`
  padding: 8px 16px;
  border-radius: 8px;
  background-color: hotpink;
  color: white;
  font-weight: bold;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: deeppink;
  }
`;

export default Button;
