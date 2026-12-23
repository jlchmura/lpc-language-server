import { RestartableClient, ShowProgress, restartClient, restartWithProgress } from "../restartClient";

/**
 * The client's Restart LPC Language Server and Restart LPC Syntax Server commands show a
 * notification for as long as the restart takes. It used to be a plain information message,
 * which nothing closed.
 */

/** A promise settled from outside. */
function deferred() {
    let resolve!: () => void, reject!: (reason: Error) => void;
    const promise = new Promise<void>((res, rej) => { resolve = res; reject = rej; });
    return { promise, resolve, reject };
}

/** A notification host that records what is on screen. */
function progressHost() {
    const open: string[] = [];
    const showProgress: ShowProgress = async (title, task) => {
        open.push(title);
        try {
            await task();
        }
        finally {
            open.splice(open.indexOf(title), 1);
        }
    };
    return { open, showProgress };
}

function fakeClient(start: () => Promise<void>, stop: () => Promise<void> = async () => {}) {
    const calls: string[] = [];
    const client: RestartableClient & { handleConnectionClosed(): Promise<string> } = {
        stop: () => { calls.push("stop"); return stop(); },
        start: () => { calls.push("start"); return start(); },
        handleConnectionClosed: async () => "original",
    };
    return { client, calls };
}

const tick = () => new Promise(resolve => setTimeout(resolve, 0));

describe("client restart commands", () => {
    it("keeps the notification up until the client has started again", async () => {
        const started = deferred();
        const { open, showProgress } = progressHost();
        const { client, calls } = fakeClient(() => started.promise);

        const restart = restartWithProgress(showProgress, "Restarting LPC Language Server...", client);
        await tick();
        expect(calls).toEqual(["stop", "start"]);
        expect(open).toEqual(["Restarting LPC Language Server..."]);

        started.resolve();
        await restart;
        expect(open).toEqual([]);
    });

    it("closes the notification when the client fails to start", async () => {
        const started = deferred();
        const { open, showProgress } = progressHost();
        const { client } = fakeClient(() => started.promise);

        const restart = restartWithProgress(showProgress, "Restarting LPC Syntax Server...", client);
        await tick();
        expect(open).toEqual(["Restarting LPC Syntax Server..."]);

        started.reject(new Error("no server"));
        await expect(restart).rejects.toThrow("no server");
        expect(open).toEqual([]);
    });

    it("starts the client even when stopping it rejects", async () => {
        const { client, calls } = fakeClient(async () => {}, async () => { throw new Error("pending request cancelled"); });
        await restartClient(client);
        expect(calls).toEqual(["stop", "start"]);
    });

    it("silences the connection-closed handler only while stopping", async () => {
        const stopped = deferred();
        const { client } = fakeClient(async () => {}, () => stopped.promise);

        const restart = restartClient(client);
        expect(await client.handleConnectionClosed()).toBeUndefined();

        stopped.resolve();
        await restart;
        expect(await client.handleConnectionClosed()).toBe("original");
    });
});
