import React from 'react';
import { Play, Square, Mic, MicOff, Trash2 } from 'lucide-react';
import { ControlsProps } from '../types';
import { useUiState } from '../contexts/UiStateContext';

export function Controls({
  running,
  muted,
  onStart,
  onStop,
  onMute,
  onUnmute,
  onClear,
}: ControlsProps) {
  const { connected } = useUiState();

  const handleStartStop = () => {
    if (running) {
      onStop();
    } else {
      onStart();
    }
  };

  const handleMuteToggle = () => {
    if (muted) {
      onUnmute();
    } else {
      onMute();
    }
  };

  return (
    <div className="border-t bg-white p-6 dark:bg-gray-900 dark:border-gray-800">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-center space-x-4">
          {/* Start/Stop Button */}
          <button
            onClick={handleStartStop}
            disabled={!connected}
            className={`btn btn-icon h-14 w-14 ${
              running
                ? 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700'
                : 'btn-primary'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            title={running ? 'Stop session' : 'Start session'}
            aria-label={running ? 'Stop voice session' : 'Start voice session'}
          >
            {running ? (
              <Square className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6" />
            )}
          </button>

          {/* Mute/Unmute Button */}
          <button
            onClick={handleMuteToggle}
            disabled={!connected || !running}
            className={`btn btn-icon h-12 w-12 ${
              muted
                ? 'bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700'
                : 'btn-secondary'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            title={muted ? 'Unmute microphone' : 'Mute microphone'}
            aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
          >
            {muted ? (
              <MicOff className="h-5 w-5" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
          </button>

          {/* Clear Transcript Button */}
          <button
            onClick={onClear}
            disabled={running}
            className="btn btn-ghost btn-icon h-12 w-12 text-gray-600 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed dark:text-gray-400 dark:hover:text-red-400"
            title="Clear transcript"
            aria-label="Clear conversation transcript"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>

        {/* Status Text */}
        <div className="mt-4 text-center">
          {!connected ? (
            <p className="text-sm text-red-600 dark:text-red-400">
              No internet connection
            </p>
          ) : running ? (
            <p className="text-sm text-green-600 dark:text-green-400">
              {muted ? 'Session active (muted)' : 'Session active'}
            </p>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Press play to start voice session
            </p>
          )}
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="mt-2 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Shortcuts: <kbd className="rounded bg-gray-100 px-1 dark:bg-gray-800">Space</kbd> start/stop,{' '}
            <kbd className="rounded bg-gray-100 px-1 dark:bg-gray-800">M</kbd> mute,{' '}
            <kbd className="rounded bg-gray-100 px-1 dark:bg-gray-800">?</kbd> help
          </p>
        </div>
      </div>
    </div>
  );
}