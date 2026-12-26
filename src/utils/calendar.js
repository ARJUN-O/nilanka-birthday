function toUtcStamp(isoString) {
  return new Date(isoString)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}

function escapeIcsText(value = '') {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildGoogleCalendarUrl(invitation) {
  const start = toUtcStamp(invitation.eventStartISO);
  const end = toUtcStamp(invitation.eventEndISO);
  const details = `${invitation.share.text}\n\nDirections: ${invitation.venue.mapsUrl}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${invitation.name}'s ${invitation.ageLabel}`,
    dates: `${start}/${end}`,
    details,
    location: invitation.venue.fullAddress,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(invitation) {
  const start = toUtcStamp(invitation.eventStartISO);
  const end = toUtcStamp(invitation.eventEndISO);
  const now = toUtcStamp(new Date().toISOString());
  const description = `${invitation.share.text}\nDirections: ${invitation.venue.mapsUrl}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nilanka Birthday//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:nilanka-1st-birthday-2027@invitation`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${invitation.name}'s ${invitation.ageLabel}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(invitation.venue.fullAddress)}`,
    `URL:${invitation.venue.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${invitation.name.toLowerCase()}-1st-birthday.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
