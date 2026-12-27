// ترتيب عشوائي جديد لكل محاولة: الأسئلة والاختيارات.
// التصحيح بيفضل على رقم الاختيار الأصلي في الداتا (q.ans / item.answer)،
// مش على مكان الاختيار على الشاشة، فالنصوص والأرقام في الداتا ما بتتغيّرش.

export function randomOrder(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  return order;
}

const sameOrder = (a: number[], b: number[]) =>
  a.length === b.length && a.every((value, i) => value === b[i]);

/** ترتيب جديد مختلف عن اللي قبله (لو ممكن) عشان كل محاولة تبان مختلفة فعلًا. */
export function nextOrder(n: number, prev?: number[]): number[] {
  if (n <= 1) return randomOrder(n);
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const order = randomOrder(n);
    if (!prev || !sameOrder(order, prev)) return order;
  }
  const base = prev && prev.length === n ? prev : randomOrder(n);
  return base.length > 1 ? [...base.slice(1), base[0]] : base;
}

/**
 * الاختيارات تتخلط في أسئلة الاختيار من متعدد بس.
 * سؤال صح/خطأ فيه اختيارين متقابلين، مش قائمة اختيارات، فترتيبهم ثابت.
 * المفاتيح هي نفس فهارس الداتا، عشان التصحيح يفضل مضبوط.
 */
export function nextOptionOrders(
  optionCounts: number[],
  prev?: Record<number, number[]>
): Record<number, number[]> {
  const orders: Record<number, number[]> = {};
  optionCounts.forEach((count, idx) => {
    if (count > 2) orders[idx] = nextOrder(count, prev?.[idx]);
  });
  return orders;
}

/** ترتيب صالح للعرض: لو لسه مفيش خلط، نعرض الترتيب الأصلي. */
export function displayOrder(order: number[] | undefined, length: number): number[] {
  if (order && order.length === length) return order;
  return Array.from({ length }, (_, i) => i);
}
