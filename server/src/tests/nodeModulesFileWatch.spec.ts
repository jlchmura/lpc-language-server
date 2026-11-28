import * as lpc from "./_namespaces/lpc.js";
import * as path from "path";
import * as fs from "fs";
import * as os from "os";

/**
 * A closed file whose path contains "/node_modules/" must be watched like any
 * other closed file. The server used to `Debug.fail("not supported")` on such
 * files, which broke every program that pulled one in. That includes the
 * bundled efun declarations whenever the server itself is installed from npm
 * (`node_modules/@lpc-lang/core/src/efuns`), leaving hover and diagnostics
 * empty.
 */
describe("closed files under node_modules are watched", () => {
    function makeLogger(): lpc.server.Logger {
        return {
            close: () => undefined,
            hasLevel: () => false,
            loggingEnabled: () => false,
            perftrc: () => undefined,
            info: () => undefined,
            msg: () => undefined,
            startGroup: () => undefined,
            endGroup: () => undefined,
            getLogFileName: () => undefined,
            isSemantic: true,
        } as unknown as lpc.server.Logger;
    }

    let service: lpc.server.ProjectService | undefined;
    let openedFile: lpc.server.NormalizedPath | undefined;

    afterEach(() => {
        // Close the open file so the service releases its projects / file watchers.
        if (service && openedFile) service.closeClientFile(openedFile);
        service = undefined;
        openedFile = undefined;
    });

    it("loads and watches an include that lives under node_modules", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), "lpc-node-modules-"));
        const header = path.join(root, "node_modules", "dep", "defs.h");
        fs.mkdirSync(path.dirname(header), { recursive: true });
        fs.writeFileSync(header, "#define ANSWER 42\n");
        const main = path.join(root, "main.c");
        fs.writeFileSync(main, '#include "node_modules/dep/defs.h"\n\nint f() { return ANSWER; }\n');
        fs.writeFileSync(
            path.join(root, "lpc-config.json"),
            JSON.stringify({}),
        );

        const watchedFiles: string[] = [];
        const noopWatcher = { close: () => undefined };
        // Delegate to the real system host but stub out file/directory watching so the
        // test doesn't leave live fs watchers (and their handles) open after teardown.
        const host = {
            ...(lpc.sys as lpc.server.ServerHost),
            setTimeout: setTimeout as any,
            clearTimeout: clearTimeout as any,
            setImmediate: setImmediate as any,
            clearImmediate: clearImmediate as any,
            watchFile: (fileName: string) => {
                watchedFiles.push(lpc.normalizePath(fileName));
                return noopWatcher;
            },
            watchDirectory: () => noopWatcher,
        } as lpc.server.ServerHost;

        service = new lpc.server.ProjectService({
            host,
            logger: makeLogger(),
            cancellationToken: lpc.server.nullCancellationToken,
            useSingleInferredProject: true,
            useInferredProjectPerProjectRoot: false,
            session: undefined,
            projectRootFolder: lpc.normalizePath(root),
        });

        openedFile = lpc.server.toNormalizedPath(lpc.normalizePath(main));
        service.openClientFileWithNormalizedPath(
            openedFile,
            fs.readFileSync(main, "utf8"),
            undefined,
            false,
            lpc.server.toNormalizedPath(lpc.normalizePath(root)),
        );

        const headerPath = lpc.normalizePath(header);
        const pr = service.getScriptInfo(openedFile)!.containingProjects[0];
        // The session marks a file for parsing before it asks for anything; do the same.
        service.markFileForParsing(openedFile);
        const project = service.getScriptInfo(openedFile)!.containingProjects[0];
        project.updateGraph();

        const headerInfo = service.getScriptInfo(headerPath);
        expect(headerInfo).toBeDefined();
        expect(watchedFiles).toContain(headerPath);

        const diagnostics = project.getLanguageService().getSemanticDiagnostics(openedFile);
        expect(diagnostics.map(d => lpc.flattenDiagnosticMessageText(d.messageText, "\n"))).toEqual([]);
    });
});
