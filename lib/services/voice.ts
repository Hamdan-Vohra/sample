import api from '../api-client';
import type { VoiceOverResponse, VoicePreset } from '../api-types';

export async function generateVoiceOver(text: string, voiceId: string, provider = 'elevenlabs', settings?: Record<string, any>): Promise<VoiceOverResponse> {
  return api.post<VoiceOverResponse>('/voice-over/generate', { text, voiceId, provider, settings });
}

export async function getVoicePresets(): Promise<{ presets: VoicePreset[] }> {
  return api.get('/voice-over/presets');
}
