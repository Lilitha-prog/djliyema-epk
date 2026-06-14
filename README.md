# DJ Liyema S.A EPK

This is the VS Code and Vercel-ready version of the EPK.

## Project Structure

- index.html - page markup
- assets/styles.css - all styling
- assets/script.js - menu, animations, and booking form logic
- api/bookings.js - Vercel backend endpoint for booking enquiries

## Booking Setup

Use three booking paths:

1. Booking form
   - The form sends details to /api/bookings.
   - On Vercel, api/bookings.js sends an email using Resend.
   - If the backend is not configured, the form opens an email draft as a fallback.

2. WhatsApp button
   - Opens WhatsApp directly to +27 81 562 3780 with a pre-filled booking message.
   - Best for fast enquiries from mobile visitors.

3. Email button
   - Opens the visitor's email app addressed to liyemamorgweni7@gmail.com.
   - Best as a direct fallback for promoters who prefer email.

## Vercel Environment Variables

Add these in Vercel Project Settings > Environment Variables:

- RESEND_API_KEY - required for automatic form-to-email delivery
- BOOKING_TO_EMAIL - optional, defaults to liyemamorgweni7@gmail.com
- BOOKING_FROM_EMAIL - optional, defaults to DJ Liyema Website <onboarding@resend.dev>

For production, verify the sending domain in Resend and use a branded sender, for example bookings@yourdomain.com.

## VS Code Workflow

1. Open this folder in VS Code.
2. Edit index.html, assets/styles.css, assets/script.js, or api/bookings.js.
3. Preview locally with Vercel CLI using: vercel dev
4. Test the booking form locally. Without RESEND_API_KEY, it should open the email fallback.
5. Deploy to Vercel.
6. Add the Resend environment variables in Vercel.
7. Test the live booking form from the deployed URL.

## Notes

Separated files are better than one large HTML file for this project because the site now has backend logic, deployment settings, and assets that will need ongoing updates.
