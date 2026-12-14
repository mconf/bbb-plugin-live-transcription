import React, { ReactNode } from 'react';
import { BBBScrollArea, colorWhite } from '@bigbluebutton/bbb-ui-components-react';
import * as Styled from './styles';

interface ScrollablePanelProps {
  children: ReactNode;
}

/**
 * The client clips whatever overflows the sidebar, so on a short screen (or with
 * cameras docked under the panel) the panel's bottom buttons would be out of reach.
 */
export function ScrollablePanel({ children }: ScrollablePanelProps): ReactNode {
  return (
    <Styled.Region>
      <BBBScrollArea fadeColor={colorWhite}>
        <Styled.Body>{children}</Styled.Body>
      </BBBScrollArea>
    </Styled.Region>
  );
}
