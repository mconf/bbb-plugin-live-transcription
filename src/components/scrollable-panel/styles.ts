import styled from 'styled-components';

// Takes what the fixed footer leaves of the panel's height; `min-height: 0` lets it shrink below
// its content so the scroll area scrolls. BBBScrollArea takes no className, hence `& > *`.
export const Region = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;

  & > * {
    flex: 1;
    min-height: 0;
  }
`;

// Fills the region when the content is short, so children can still grow into the free space.
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
`;
