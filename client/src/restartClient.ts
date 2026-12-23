/** What a restart needs of a language client. */
export interface RestartableClient {
    stop(): Promise<void>;
    start(): Promise<void>;
}

/** Shows `title` as a notification that stays up until `task` settles. */
export type ShowProgress = (title: string, task: () => Promise<void>) => PromiseLike<void>;

export async function restartClient(c: RestartableClient): Promise<void> {
    // Temporarily suppress handleConnectionClosed to work around
    // vscode-languageclient v8 bug that shows "Server will not be
    // restarted" error during intentional stop/restart.
    const origHandler = (c as any).handleConnectionClosed;
    (c as any).handleConnectionClosed = async () => {};
    try {
        await c.stop();
    } catch {
        // Pending requests may be rejected during stop
    } finally {
        (c as any).handleConnectionClosed = origHandler;
    }
    await c.start();
}

/** Shows `title` while the client restarts; the notification closes when it is back up. */
export function restartWithProgress(showProgress: ShowProgress, title: string, c: RestartableClient): PromiseLike<void> {
    return showProgress(title, () => restartClient(c));
}
