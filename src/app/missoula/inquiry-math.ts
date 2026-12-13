export const limit = 10;
export const empty = { booked: 0, open: 0, declined: 0, other: 0, unknown: 0 };
export type Counts = typeof empty;
export type Outcome = keyof Counts;

export function calculate(counts: Counts) {
  const matched = counts.booked + counts.open + counts.declined;
  const total = matched + counts.other + counts.unknown;
  return {
    total,
    matched,
    rate: matched ? Math.round(100 * counts.booked / matched) : null,
  };
}

export function nextCheck({ booked, open, declined, other, unknown }: Counts) {
  if (open) return "I’d pull up the last estimate that’s still open. Did you tell the customer you’d call back, or are you both waiting for the phone to ring?";
  if (unknown) return "Before you write anybody off, match the phone numbers you’re unsure about to your estimates and calendar. You may have already done the work.";
  if (other === limit) return "Nobody asked for the work you picked. Try searching for that job in Missoula. Which shops come up, and what do their websites say about it?";
  if (declined) return "I’d find out why the last one fell through. If they needed you Tuesday and you couldn’t get there until Friday, what good would a bigger ad budget have done?";
  if (booked === limit) return "You booked all ten. Before you spend a dime bringing in more, how much did you make on those jobs? And how soon could you fit another one in?";
  return "You booked every request for that work. I’d find out how those customers found you before I changed anything about how you answer the phone.";
}
