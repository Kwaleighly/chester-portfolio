// A few slowly falling sakura petals (pure CSS, no JavaScript)
const petals = [
  { left: "8%", size: 10, dur: 16, delay: 0 },
  { left: "22%", size: 8, dur: 20, delay: 4 },
  { left: "38%", size: 12, dur: 18, delay: 9 },
  { left: "55%", size: 9, dur: 22, delay: 2 },
  { left: "70%", size: 11, dur: 17, delay: 7 },
  { left: "86%", size: 8, dur: 21, delay: 11 },
];

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          style={{ left: p.left, width: p.size, height: p.size * 1.3, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}
        />
      ))}
    </div>
  );
}
