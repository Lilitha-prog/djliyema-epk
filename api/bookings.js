const RESEND_ENDPOINT = 'https://api.resend.com/emails';

function json(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

function sanitize(value) {
  return String(value || '').replace(/[<>]/g, '').trim();
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.BOOKING_TO_EMAIL || 'liyemamorgweni7@gmail.com';
  const fromEmail = process.env.BOOKING_FROM_EMAIL || 'DJ Liyema Website <onboarding@resend.dev>';

  if (!apiKey) {
    return json(res, 503, { error: 'Email service is not configured' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const name = sanitize(body.name);
  const email = sanitize(body.email);
  const phone = sanitize(body.phone);
  const eventType = sanitize(body.eventType);
  const eventDetails = sanitize(body.eventDetails);
  const message = sanitize(body.message);

  if (!name || !email) {
    return json(res, 400, { error: 'Name and email are required' });
  }

  const text = [
    'New booking enquiry from the DJ Liyema S.A EPK.',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + phone,
    'Event Type: ' + eventType,
    'Event Date & Location: ' + eventDetails,
    '',
    'Message:',
    message || '(No extra message provided)'
  ].join('\n');

  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: 'Booking enquiry from ' + name,
      text
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    return json(res, 502, { error: 'Email provider failed', detail: errorText });
  }

  return json(res, 200, { ok: true });
};
