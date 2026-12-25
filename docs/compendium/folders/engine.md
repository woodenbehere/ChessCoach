---
title: The engine folder
summary: The chess rules in five files and about 230 lines: board, attacks, move generation, making moves, notation.
---
A complete set of chess move rules: every legal move in any position, including castling, en passant and promotion, plus check, mate and standard notation. It knows nothing about the screen or the game being reviewed; the rest of the app only calls [[playSan]], [[legalMoves]], [[inCheck]], [[initialState]] and a few helpers. The Move rules part (starting at [[attacks-and-check|Attacks and check]]) explains it chapter by chapter.

| File | Does |
|---|---|
| [[engine/0010-board-basics.js]] | Square names, the direction tables, the starting position, copying a position |
| [[engine/0020-attacks.js]] | [[attacked]]: is a square attacked by a side? |
| [[engine/0030-move-generation.js]] | [[pseudo]]: every move each piece could make |
| [[engine/0040-make-move.js]] | [[make]], [[legalMoves]], [[inCheck]] |
| [[engine/0050-notation.js]] | [[sanBase]] writes a move's name; [[playSan]] reads one and plays it |
