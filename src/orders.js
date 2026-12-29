export const BREADS = {
  sourdough: 'Sourdough',
  rye: 'Dark rye',
  baguette: 'Baguette',
};

/** The line the baker sees, such as "2 x Dark rye (sliced, please)". */
export function orderLine(order) {
  const bread = `${order.amount} x ${BREADS[order.bread]}`;
  const note = order.note?.trim();
  return note ? `${bread} (${note})` : bread;
}
