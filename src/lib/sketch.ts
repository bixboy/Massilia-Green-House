/**
 * Donne à un tracé SVG l'allure d'un trait de plume : les droites se courbent très légèrement.
 * Calculé au build, toujours identique d'un build à l'autre. `place` déplace et agrandit le tracé.
 */
export interface Place { x?: number; y?: number; scale?: number; flip?: boolean }

const ARITY: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, A: 7, Z: 0 };

export function sketch(path: string, { x: dx = 0, y: dy = 0, scale = 1, flip = false }: Place = {}): string {
  let seed = [...path].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) | 0, 7);
  const random = () => {
    seed = (Math.imul(seed ^ (seed >>> 15), 2246822519) + 0x6d2b79f5) | 0;
    return ((seed >>> 0) % 1000) / 1000 - 0.5;
  };
  const tokens = path.match(/[a-zA-Z]|-?\d*\.?\d+/g) ?? [];
  const out: string[] = [];
  const point = (x: number, y: number) => `${((flip ? -x : x) * scale + dx).toFixed(1)} ${(y * scale + dy).toFixed(1)}`;
  let [x, y, startX, startY, index, command] = [0, 0, 0, 0, 0, ''];

  const line = (toX: number, toY: number) => {
    const length = Math.hypot(toX - x, toY - y) || 1;
    const bend = Math.min(2.4, length * 0.035) * random() * 2;
    const slide = 0.5 + random() * 0.3;
    out.push(`Q${point(x + (toX - x) * slide - ((toY - y) / length) * bend, y + (toY - y) * slide + ((toX - x) / length) * bend)} ${point(toX, toY)}`);
    [x, y] = [toX, toY];
  };

  while (index < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[index]!)) command = tokens[index++]!;
    const kind = command.toUpperCase();
    const n = tokens.slice(index, index + ARITY[kind]!).map(Number);
    index += ARITY[kind]!;
    const [baseX, baseY] = command === kind ? [0, 0] : [x, y];
    if (kind === 'Z') {
      if (x !== startX || y !== startY) line(startX, startY);
      out.push('Z');
    } else if (kind === 'M') {
      [x, y] = [baseX + n[0]!, baseY + n[1]!];
      [startX, startY] = [x, y];
      out.push(`M${point(x, y)}`);
      command = command === 'M' ? 'L' : 'l';
    } else if (kind === 'L') line(baseX + n[0]!, baseY + n[1]!);
    else if (kind === 'H') line(baseX + n[0]!, y);
    else if (kind === 'V') line(x, baseY + n[0]!);
    else if (kind === 'A') {
      [x, y] = [baseX + n[5]!, baseY + n[6]!];
      out.push(`A${n[0]! * scale} ${n[1]! * scale} ${n[2]} ${n[3]} ${flip ? 1 - n[4]! : n[4]} ${point(x, y)}`);
    } else {
      const points = [];
      for (let i = 0; i < n.length; i += 2) points.push(point(baseX + n[i]!, baseY + n[i + 1]!));
      out.push(kind + points.join(' '));
      [x, y] = [baseX + n.at(-2)!, baseY + n.at(-1)!];
    }
  }
  return out.join('');
}
