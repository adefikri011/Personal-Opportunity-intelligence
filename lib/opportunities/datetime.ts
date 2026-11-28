export function localDateTimeToDate(
  value: string,
  timeZone: string,
): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);

  if (!match) return null;

  const [, yearText, monthText, dayText, hourText, minuteText] = match;
  const [year, month, day, hour, minute] = [
    yearText,
    monthText,
    dayText,
    hourText,
    minuteText,
  ].map(Number);
  const targetUtc = Date.UTC(year, month - 1, day, hour, minute);
  const normalized = new Date(targetUtc);

  if (
    year < 1970 ||
    normalized.getUTCFullYear() !== year ||
    normalized.getUTCMonth() !== month - 1 ||
    normalized.getUTCDate() !== day ||
    normalized.getUTCHours() !== hour ||
    normalized.getUTCMinutes() !== minute
  ) {
    return null;
  }

  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });

    let candidate = targetUtc;

    for (let attempt = 0; attempt < 4; attempt += 1) {
      const parts = Object.fromEntries(
        formatter
          .formatToParts(new Date(candidate))
          .map(({ type, value: partValue }) => [type, partValue]),
      );
      const representedUtc = Date.UTC(
        Number(parts.year),
        Number(parts.month) - 1,
        Number(parts.day),
        Number(parts.hour),
        Number(parts.minute),
        Number(parts.second),
      );
      const difference = targetUtc - representedUtc;

      if (difference === 0) break;
      candidate += difference;
    }

    const finalParts = Object.fromEntries(
      formatter
        .formatToParts(new Date(candidate))
        .map(({ type, value: partValue }) => [type, partValue]),
    );

    if (
      Number(finalParts.year) !== year ||
      Number(finalParts.month) !== month ||
      Number(finalParts.day) !== day ||
      Number(finalParts.hour) !== hour ||
      Number(finalParts.minute) !== minute
    ) {
      return null;
    }

    return new Date(candidate);
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}
