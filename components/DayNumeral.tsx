import clsx from "clsx";

/**
 * A day set in the calendar face, optically flush with the left edge.
 * A leading 1 carries more side bearing than the other digits.
 */
export default function DayNumeral({
  day,
  className,
}: {
  day: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "block font-numeral font-black tracking-tighter whitespace-nowrap",
        String(day).startsWith("1") ? "numeral-flush-one" : "numeral-flush",
        className,
      )}
    >
      {day}
    </span>
  );
}
