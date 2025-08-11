function makeGrader(boundary) {
 
  const copiedBoundary = { ...boundary };

  const grades = Object.keys(copiedBoundary).sort(
    (g1, g2) => copiedBoundary[g2] - copiedBoundary[g1]
  );

  return function grade(score) {
    for (let g of grades) {
      if (score >= copiedBoundary[g]) {
        return g;
      }
    }
    return "F"; 
  };
}

const boundary = { A: 90, B: 75, C: 60, D: 40 };
const grade = makeGrader(boundary);

console.log(grade(90)); // A
console.log(grade(80)); // B
console.log(grade(62)); // C
console.log(grade(45)); // D
console.log(grade(25)); // F
