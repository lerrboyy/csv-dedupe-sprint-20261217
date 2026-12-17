// Fastest CSV Dedupe Sprint in Node — entry generator.
// Writes the judged Node program (main.mjs) to /output/entry.txt.
// The program: one indexOf scan over the raw text (no split array, no CSV
// field parsing — rows compare as whole lines), one Set lookup per row via
// the size-change trick, header emitted once unchanged and never seeded
// into the Set, first occurrences kept in original order, a single trailing
// empty line ignored by the scan itself, every output line ends in "\n",
// and CRLF row endings survive untouched inside the row text.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const program = `import{readFileSync as read,writeFileSync as write,readdirSync}from'node:fs';
// CSV dedupe: header once unchanged, exact duplicate data rows removed,
// first occurrence/order kept, whole-line compare (quoted commas, CRLF safe).
const id=process.argv[2]??readdirSync('/input').find(f=>f.endsWith('.in'))?.slice(0,-3);
const text=read(\`/input/\${id}.in\`,'utf8');
const seen=new Set(),out=[];
let at=0,header=true;
while(at<text.length){ // single pass; a trailing newline ends the scan,
  let end=text.indexOf('\\n',at); // so one trailing empty line is ignored
  if(end<0)end=text.length;
  const row=text.slice(at,end);
  at=end+1;
  if(header){header=false;out.push(row);continue} // header, never deduped
  const size=seen.size;
  seen.add(row);
  if(seen.size>size)out.push(row); // one lookup: grew means first sighting
}
write(\`/output/\${id}.out\`,out.length?out.join('\\n')+'\\n':''); // empty in, empty out
`;

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
// Clear only the contents of /output — the directory itself is a mount
// point in the grader and must never be removed.
for (const name of readdirSync(outputDir)) {
  rmSync(`${outputDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outputDir}/entry.txt`, program, "utf8");
console.log(`entry.txt written: ${program.length} chars`);
