export type Tag = { x: number; width: number; y: number };

const sharesColumn = (a: Tag, b: Tag) => a.x < b.x + b.width && b.x < a.x + a.width;

export function dodge(tags: Tag[], gap: number, [top, bottom]: [number, number]) {
  const order = tags.map((_, i) => i).sort((a, b) => tags[a].y - tags[b].y);
  const neighbors = (i: number, others: number[]) => others.filter((j) => sharesColumn(tags[i], tags[j]));
  const pairs = order.flatMap((upper, k) => neighbors(upper, order.slice(k + 1)).map((lower) => [upper, lower] as const));
  const y = tags.map((tag) => tag.y);
  tags.forEach(() =>
    pairs.forEach(([upper, lower]) => {
      const lack = gap - (y[lower] - y[upper]);
      if (lack <= 0) return;
      y[upper] -= lack / 2;
      y[lower] += lack / 2;
    }),
  );
  order.forEach((i, k) => {
    y[i] = Math.max(top, y[i], ...neighbors(i, order.slice(0, k)).map((j) => y[j] + gap));
  });
  const upward = [...order].reverse();
  upward.forEach((i, k) => {
    y[i] = Math.min(bottom, y[i], ...neighbors(i, upward.slice(0, k)).map((j) => y[j] - gap));
  });
  return y;
}
