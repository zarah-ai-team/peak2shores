/** "La Dolce Vita", a capital "A" with the word it belongs to, and a dash
    with the word before it. */
const PAIRS = /(La Dolce Vita\S*|\bA \S+|\S+ [—–](?= ))/;

/**
 * A title whose small words keep to the next one on a phone, where a line
 * that ends "The Beauty of the Wild – A" or "Experience La", or that begins
 * with the dash, reads as a slip.
 * The words are wrapped here and held by `.tied` (globals.css, phones only),
 * not joined by a no-break space in the data: a title also goes to the forms,
 * the browser's tab and the tracking, and wide screens keep their lines.
 */
export function Tied({ children }: { children: string }) {
  return children.split(PAIRS).map((part, i) =>
    i % 2 ? (
      <span key={i} className="tied">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
