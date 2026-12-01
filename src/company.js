export const businessLocation = 'Brzesko County, Poland';
export const contactEmail = 'hello@sponsorevidence.com';

const businessDate = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export function formatBusinessDate(isoDate) {
  return businessDate.format(new Date(`${isoDate}T00:00:00Z`));
}
