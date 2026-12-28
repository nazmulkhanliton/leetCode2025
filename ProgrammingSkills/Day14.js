//1275. Find Winner on a Tic Tac Toe Game
var tictactoe = function (moves) {
  // 8 counters: rows 0-2, columns 3-5, diagonal 6, anti-diagonal 7
  const score = new Array(8).fill(0);

  for (let i = 0; i < moves.length; i++) {
    const [r, c] = moves[i];
    const p = i % 2 === 0 ? 1 : -1; // A = +1, B = -1

    score[r] += p;                    // row
    score[3 + c] += p;                // column
    if (r === c) score[6] += p;       // diagonal
    if (r + c === 2) score[7] += p;   // anti-diagonal

    // 3 marks in one line means this player wins
    if (score.some((s) => Math.abs(s) === 3)) return p === 1 ? "A" : "B";
  }
  return moves.length === 9 ? "Draw" : "Pending";
};

let moves = [[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]];
console.log(tictactoe(moves)); // Output: "A"