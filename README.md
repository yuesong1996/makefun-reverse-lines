# First to pass: reverse the lines of a file

![competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/yuesong1996/makefun-reverse-lines/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/yuesong1996/makefun-reverse-lines/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
"First to pass: reverse the lines of a file".
`main.ts` reads the only file in `/input` (`<id>.in`) and writes its
lines in reverse order to `/output/<id>.out`, byte for byte: only LF
ends a line, every other byte of a line is kept exactly as it was,
and every output line ends with a single LF. The work is done on the
raw bytes in one linear pass, so empty files, a missing final
newline, CR LF endings, byte-order marks and files of 1,000,000
lines are all handled the same way.

Run: `node main.ts`
