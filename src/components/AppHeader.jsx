import React from 'react';
import PhaseNav from './PhaseNav.jsx';
import { HomeButton, AudioButton } from './TopBar.jsx';

/**
 * Header cluster — Home button sits adjacent to the left of the journey
 * pill (beside Wonder) and the audio toggle sits adjacent to the right
 * (beside Reflect), forming one unified navigation row at the top.
 */
export default function AppHeader({ currentPhase, onPhaseClick, audioEnabled, onToggleAudio, onHome }) {
  if (currentPhase === 'intro') {
    return (
      <div className="app-header-corners intro-header">
        <AudioButton audioEnabled={audioEnabled} onToggleAudio={onToggleAudio} />
      </div>
    );
  }

  return (
    <div className="app-header-row">
      <HomeButton onHome={onHome} show />
      <PhaseNav currentPhase={currentPhase} onPhaseClick={onPhaseClick} />
      <AudioButton audioEnabled={audioEnabled} onToggleAudio={onToggleAudio} />
    </div>
  );
}
