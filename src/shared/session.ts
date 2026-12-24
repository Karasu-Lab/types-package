export type SessionSource = string;

export interface SessionWithSource {
    session: { id: string; [key: string]: unknown };
    user: { id: string; [key: string]: unknown };
    source: SessionSource | null;
}

export interface SessionDeviceSource {
    sessionId: string;
    userId: string;
    source: SessionSource;
}

export type SessionPlatform = 'android' | 'ios' | 'windows' | 'macos' | 'linux';

export type SessionApplication = 'karasulab' | 'edge' | 'firefox' | 'chrome' | 'safari';

export interface SessionClient {
    platform: SessionPlatform | null;
    application: SessionApplication | null;
}

export interface AuthSession {
    id: string;
    userId: string;
    ipAddress: string | null;
    userAgent: string | null;
    client: SessionClient;
    createdAt: string;
    updatedAt: string;
    expiresAt: string;
}

export interface ActiveSession extends AuthSession {
    source: SessionSource | null;
    current: boolean;
}
