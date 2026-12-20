const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
];

const pad = (value) => String(value).padStart(2, '0');

export const escapeHtml = (value) => String(value).replace(
  /[&<>"']/g,
  (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    '\'': '&#39;',
  })[character]
);

export const getTypeLabel = (type) =>
  type.charAt(0).toUpperCase() + type.slice(1);

export const getDateAttribute = (date) => date.slice(0, 10);

export const getDateTimeAttribute = (date) => date.slice(0, 16);

export const getDisplayDate = (date) => {
  const value = new Date(date);

  return `${MONTHS[value.getMonth()]} ${value.getDate()}`;
};

export const getDisplayTime = (date) => {
  const value = new Date(date);

  return `${pad(value.getHours())}:${pad(value.getMinutes())}`;
};

export const getFormDate = (date) => {
  if (!date) {
    return '';
  }

  const value = new Date(date);
  const day = pad(value.getDate());
  const month = pad(value.getMonth() + 1);
  const year = String(value.getFullYear()).slice(-2);

  return `${day}/${month}/${year} ${getDisplayTime(date)}`;
};

export const getDuration = (dateFrom, dateTo) => {
  const minutes = Math.round(
    (new Date(dateTo) - new Date(dateFrom)) / 60000
  );

  const hoursPart = Math.floor(minutes / 60);
  const minutesPart = minutes % 60;

  if (hoursPart === 0) {
    return `${minutesPart}M`;
  }

  return `${pad(hoursPart)}H ${pad(minutesPart)}M`;
};
