
export default function randomQuote(arr) {
  const idx = Math.floor(Math.random() * arr.length);
  return arr[idx];
}
