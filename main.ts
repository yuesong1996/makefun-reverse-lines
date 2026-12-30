// Reverse the lines of a file, byte for byte.
//
// The grader starts this program with no argument: it reads the only
// file in the input directory (/input/<id>.in) and writes the answer
// to the output directory (/output/<id>.out). For local grading with
// the process driver, MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR name
// those directories instead.
//
// Only LF (byte 0x0A) ends a line. Every other byte -- CR, NUL, a
// byte-order mark, blanks at either end of a line -- belongs to its
// line and is written back unchanged, so the whole job is done on
// the raw Buffer and the text is never decoded. A newline at the end
// of the file ends its last line (no empty line follows it); a last
// line without a newline still gets one in the answer; an empty
// file gives an empty answer file, which is still written.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
  if (name === undefined) {
    throw new Error(`no .in file in ${inputDir}`);
  }
  const data = readFileSync(join(inputDir, name));

  // Collect the start offset of every line. A line starts at 0 and
  // just after each LF, except that a start at the very end of the
  // file (the piece after a final LF) is not a line.
  const starts: number[] = [];
  if (data.length > 0) {
    starts.push(0);
    let at = data.indexOf(LF);
    while (at !== -1) {
      if (at + 1 < data.length) {
        starts.push(at + 1);
      }
      at = data.indexOf(LF, at + 1);
    }
  }

  // The answer is as long as the input, plus one LF when the input
  // does not end with one (and is not empty).
  const endsWithLf = data.length > 0 && data[data.length - 1] === LF;
  const out = Buffer.allocUnsafe(
    data.length + (data.length > 0 && !endsWithLf ? 1 : 0),
  );

  // Copy the lines in reverse order into the preallocated answer,
  // each followed by a single LF. One write at the end. This is
  // linear in the size of the file: the offsets are gathered once,
  // each byte is copied once, and nothing is rebuilt per line, so
  // a file of 1,000,000 lines (empty ones included) stays fast.
  let pos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    // The line runs to the LF before the next line, or to the end
    // of the file for the last line (dropping its final LF if any).
    const end =
      i + 1 < starts.length
        ? starts[i + 1] - 1
        : endsWithLf
          ? data.length - 1
          : data.length;
    if (end > start) {
      pos += data.copy(out, pos, start, end);
    }
    out[pos++] = LF;
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), out);
}

main();
