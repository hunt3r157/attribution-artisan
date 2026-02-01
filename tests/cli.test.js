import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const bin = path.resolve(__dirname, "../bin/attribution-artisan.mjs");
const fixtureDir = path.resolve(__dirname, "fixtures/fake-project");

describe("attribution-artisan CLI", () => {
	it("generates THIRD_PARTY_NOTICES.md in fake project", () => {
		// Clean up before run
		const outFile = path.join(fixtureDir, "THIRD_PARTY_NOTICES.md");
		if (fs.existsSync(outFile)) fs.unlinkSync(outFile);

		// Run CLI
		execSync(`node "${bin}" generate --include-texts MIT`, { cwd: fixtureDir });

		// Assert file created
		expect(fs.existsSync(outFile)).toBe(true);
		const content = fs.readFileSync(outFile, "utf8");

		// Assert content
		expect(content).toContain("fake-lib@1.0.0");
		expect(content).toContain("https://github.com/fake/lib");
		expect(content).toContain("This is a fake MIT license text");
	});
});
