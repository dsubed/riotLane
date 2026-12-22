import { exists } from "@std/fs";
import { join } from "@std/path";

export default class BoardData {
    private dataDir: string;
    private ready: Promise<void>;
    boards?: string[];

    constructor() {
        this.dataDir = join(Deno.cwd(), "data");
        this.ready = this.ensureDataDir();
    }

    private async ensureDataDir(): Promise<void> {
        if (!(await exists(this.dataDir))) {
            await Deno.mkdir(this.dataDir);
        }
    }

    async getBoards(personId: string): Promise<string[]> {
        this.boards = await this.getBoardsFromDisk();
    }

    async getBoardsFromDisk() {
        await this.ready;
        const personBoardsDir = Deno.readDir(this.dataDir);
        for await (const entry of personBoardsDir) {
            if (entry.isDirectory) {
                const boardDir = join(this.dataDir, entry.name);
                const boardNames = await Deno.readDir(boardDir);
                for await (const boardEntry of boardNames) {
                    if (boardEntry.isFile && boardEntry.name.endsWith(".json")) {
                        // Do something with each board file
                    }
                }
            }
        }
    }
}