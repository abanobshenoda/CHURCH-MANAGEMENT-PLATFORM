const formatter = new Intl.DateTimeFormat('en-u-ca-coptic', {
  calendar: 'coptic',
  day: 'numeric',
  month: 'numeric',
  timeZone: 'UTC',
  year: 'numeric',
});

type CopticDate = {
  year: number;
  month: number;
  day: number;
};

function gregorianToCoptic(date: Date): CopticDate {
  const parts = formatter.formatToParts(date);
  const value = (type: 'year' | 'month' | 'day') => {
    const part = parts.find((item) => item.type === type);
    if (!part) {
      throw new Error(`The runtime Coptic calendar formatter did not return "${type}".`);
    }

    return Number(part.value);
  };

  const copticDate = { year: value('year'), month: value('month'), day: value('day') };
  if (
    !Number.isInteger(copticDate.year) ||
    !Number.isInteger(copticDate.month) ||
    !Number.isInteger(copticDate.day) ||
    copticDate.year < 1 ||
    copticDate.month < 1 ||
    copticDate.month > 13 ||
    copticDate.day < 1 ||
    copticDate.day > 30
  ) {
    throw new Error(`Invalid Coptic date returned for ${date.toISOString()}.`);
  }

  return copticDate;
}

function assertKnownDate(gregorian: string, expected: CopticDate) {
  const actual = gregorianToCoptic(new Date(`${gregorian}T12:00:00.000Z`));
  if (
    actual.year !== expected.year ||
    actual.month !== expected.month ||
    actual.day !== expected.day
  ) {
    throw new Error(
      `Coptic calendar check failed for ${gregorian}: expected ${expected.year}/${expected.month}/${expected.day}, got ${actual.year}/${actual.month}/${actual.day}.`,
    );
  }
}

export async function seedCopticCalendar() {
  assertKnownDate('2025-09-11', { year: 1742, month: 1, day: 1 });
  assertKnownDate('2026-12-04', { year: 1743, month: 3, day: 25 });

  const dayMilliseconds = 24 * 60 * 60 * 1000;
  const start = Date.UTC(1900, 0, 1, 12);
  const end = Date.UTC(2101, 0, 1, 12);
  let verifiedDays = 0;

  for (let timestamp = start; timestamp < end; timestamp += dayMilliseconds) {
    gregorianToCoptic(new Date(timestamp));
    verifiedDays += 1;
  }

  console.info(
    `Verified dynamic Coptic calendar conversion for ${verifiedDays.toLocaleString()} dates (1900–2100); no date-map rows are stored.`,
  );
}
