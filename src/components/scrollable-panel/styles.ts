import styled from 'styled-components';

// BBBScrollArea takes no className, so its scroll element gets the panel's height from here.
export const Region = styled.div`
  height: 100%;

  & > * {
    height: 100%;
    box-sizing: border-box;
  }
`;

// Fills the panel when the content is short, so children can still push a footer to the bottom.
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
`;
