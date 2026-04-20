/**
 * Interop Service
 *
 * Handles cross-app communication via BroadcastChannel (browser fallback).
 * The interop.io engineer will replace or extend this with io.Connect Desktop APIs.
 *
 * Event flow:
 *   Epic  --[CASE_SELECTED]--> Titan, Ovation
 *   Titan --[DATA_UPDATED]---> Epic, Ovation
 *   Epic  --[REQUEST_OPEN_APP]--> Ovation
 */

export type InteropEventType = 'CASE_SELECTED' | 'REQUEST_OPEN_APP' | 'DATA_UPDATED';

export interface CaseSelectedPayload {
  caseId: string;
  customerId: string;
  accountNumber: string;
}

export interface RequestOpenAppPayload {
  targetApp: 'OVATION' | 'TITAN';
  context: {
    customerId: string;
    accountNumber: string;
  };
}

export interface DataUpdatedPayload {
  accountNumber: string;
  newReturnCount: number;
}

export type InteropPayload = CaseSelectedPayload | RequestOpenAppPayload | DataUpdatedPayload;

export interface InteropEvent {
  type: InteropEventType;
  payload: InteropPayload;
  timestamp: number;
}

const EVENT_TYPES: InteropEventType[] = ['CASE_SELECTED', 'REQUEST_OPEN_APP', 'DATA_UPDATED'];

class InteropService {
  private listeners: Map<InteropEventType, Set<(payload: InteropPayload) => void>> = new Map();
  private channels: Map<string, BroadcastChannel> = new Map();

  constructor() {
    this.setupChannels();
  }

  private setupChannels() {
    for (const eventType of EVENT_TYPES) {
      const channelName = `interop.${eventType}`;
      const channel = new BroadcastChannel(channelName);

      channel.onmessage = (event) => {
        const interopEvent = event.data as InteropEvent;
        console.log(`[Interop] Received ${eventType}:`, interopEvent.payload);
        this.notifyListeners(eventType, interopEvent.payload);
      };

      this.channels.set(channelName, channel);
    }
  }

  broadcast(type: InteropEventType, payload: InteropPayload) {
    const channelName = `interop.${type}`;
    const channel = this.channels.get(channelName);

    if (!channel) {
      console.error(`[Interop] No channel found for ${type}`);
      return;
    }

    const event: InteropEvent = { type, payload, timestamp: Date.now() };
    channel.postMessage(event);
    console.log(`[Interop] Broadcasted ${type}:`, payload);
  }

  subscribe(type: InteropEventType, callback: (payload: InteropPayload) => void) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(callback);

    // Return unsubscribe function
    return () => {
      this.listeners.get(type)?.delete(callback);
    };
  }

  private notifyListeners(type: InteropEventType, payload: InteropPayload) {
    this.listeners.get(type)?.forEach((cb) => cb(payload));
  }

  cleanup() {
    this.channels.forEach((channel) => channel.close());
    this.channels.clear();
    this.listeners.clear();
  }
}

// Singleton - one instance per app
export const interopService = new InteropService();
