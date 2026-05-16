import { useMemo } from "react";

export function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        left: Math.random() * 100,
        size: 6 + Math.random() * 10,
        delay: Math.random() * 15,
        dur: 14 + Math.random() * 12,
      })),
    []
  );
  return (
    <>
      {petals.map((p, i) => (
        <span
          key={i}
          className="sakura-petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animation: `drift ${p.dur}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </>
  );
}
