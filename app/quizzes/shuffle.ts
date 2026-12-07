export function shuffleArray<T>(items: readonly T[]) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function hasSameOrder<T>(
  items: readonly T[],
  previousOrder: readonly (number | string)[] | undefined,
  getValue: (item: T) => number | string
) {
  return Boolean(
    previousOrder &&
      items.length === previousOrder.length &&
      items.every((item, index) => getValue(item) === previousOrder[index])
  );
}

export function avoidSameOrder<T>(
  items: T[],
  previousOrder: readonly (number | string)[] | undefined,
  getValue: (item: T) => number | string
) {
  if (items.length < 2 || !hasSameOrder(items, previousOrder, getValue)) {
    return items;
  }

  return [items[1], items[0], ...items.slice(2)];
}

