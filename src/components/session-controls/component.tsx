import * as React from 'react';
import { ReactNode, useCallback } from 'react';
import { IntlShape, defineMessages } from 'react-intl';
import { PluginApi, DataChannelTypes } from 'bigbluebutton-html-plugin-sdk';
import {
  Pause as MDPauseIcon,
  PlayArrow as MDPlayArrowIcon,
  Stop as MDStopIcon,
} from '@mui/icons-material';
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';
import { DataChannelResponse } from '../types';
import {
  LIVE_TRANSCRIPTION_DATA_CHANNEL_NAME, TRANSCRIPTION_SESSION_STATE, pluginLogger,
} from '../../index';
import * as Styled from '../started-live-transcription/styles';

const intlMessages = defineMessages({
  pauseButtonLabel: {
    id: 'sidekick.panel.pauseButton.label',
    description: 'Label for the button that pauses transcription for everyone',
    defaultMessage: 'Pause',
  },
  resumeButtonLabel: {
    id: 'sidekick.panel.resumeButton.label',
    description: 'Label for the button that resumes a paused transcription for everyone',
    defaultMessage: 'Resume',
  },
  stopButtonLabel: {
    id: 'sidekick.panel.stopButton.label',
    description: 'Label for the button that ends transcription for everyone',
    defaultMessage: 'End',
  },
});

interface SessionControlsProps {
  pluginApi: NonNullable<PluginApi>;
  intl: IntlShape;
}

export function SessionControls({ pluginApi, intl }: SessionControlsProps): ReactNode {
  const {
    data: sessionData,
    pushEntry: pushSessionState,
  } = pluginApi.useDataChannel!<DataChannelResponse>(
    LIVE_TRANSCRIPTION_DATA_CHANNEL_NAME,
    DataChannelTypes.LATEST_ITEM,
  );
  const sessionEntry = sessionData?.data?.[0]?.payloadJson;
  const isPaused = sessionEntry?.state === TRANSCRIPTION_SESSION_STATE.PAUSED;

  const handleTogglePause = useCallback(() => {
    if (!sessionEntry?.locale) return;
    const nextState = isPaused
      ? TRANSCRIPTION_SESSION_STATE.STARTED
      : TRANSCRIPTION_SESSION_STATE.PAUSED;
    pluginLogger.info('Toggling transcription pause state for everyone', { logCode: 'live_transcription_toggle_pause', extraInfo: { nextState } });
    pushSessionState({ state: nextState, locale: sessionEntry.locale });
  }, [isPaused, sessionEntry, pushSessionState]);

  const handleStop = useCallback(() => {
    if (!sessionEntry?.locale) return;
    pluginLogger.info('Stopping transcription for everyone', { logCode: 'live_transcription_stop' });
    pushSessionState({ state: TRANSCRIPTION_SESSION_STATE.STOPPED, locale: sessionEntry.locale });
  }, [sessionEntry, pushSessionState]);

  return (
    <Styled.SessionControlsRow>
      <BBButton
        label={intl.formatMessage(isPaused
          ? intlMessages.resumeButtonLabel : intlMessages.pauseButtonLabel)}
        iconStart={isPaused
          ? <MDPlayArrowIcon style={{ fontSize: '0.85rem' }} />
          : <MDPauseIcon style={{ fontSize: '0.85rem' }} />}
        variant="secondary"
        color="neutral"
        onClick={handleTogglePause}
      />
      <BBButton
        label={intl.formatMessage(intlMessages.stopButtonLabel)}
        iconStart={<MDStopIcon style={{ fontSize: '0.85rem' }} />}
        variant="primary"
        color="danger"
        onClick={handleStop}
      />
    </Styled.SessionControlsRow>
  );
}
