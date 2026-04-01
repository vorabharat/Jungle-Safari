# 📧 Email Confirmation Setup Guide

This guide will help you set up email sending for booking confirmations using EmailJS.

## What is EmailJS?

EmailJS is a service that lets you send emails directly from the frontend without needing a backend server. It's free for up to 200 emails per month.

## Step-by-Step Setup

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up Free"**
3. Create your account (you can sign up with Google, GitHub, or email)

### Step 2: Add Email Service

1. After logging in, click **"Add Service"**
2. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
3. Connect your email account (this will be the "From" email address)
4. Click **"Create Service"**
5. **Note your Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template

1. Click **"Email Templates"** in the left menu
2. Click **"Create New Template"**
3. Design your email template using the variables below:

#### Email Template Variables:

```
{{to_name}}           - Customer's name
{{to_email}}          - Customer's email
{{booking_id}}        - Unique booking ID
{{park_name}}         - Park name
{{safari_date}}       - Safari date
{{number_of_people}}  - Number of people
{{booking_date}}      - Date of booking
{{booking_time}}      - Time of booking
{{activities_list}}   - List of activities booked
{{subtotal}}          - Subtotal amount
{{gst}}               - GST amount
{{total_amount}}      - Total amount
{{phone}}             - Customer's phone
{{support_email}}     - Your support email
{{support_phone}}     - Your support phone
{{website}}           - Your website URL
```

#### Sample Email Template:

```html
<h1>Booking Confirmation</h1>
<p>Dear {{to_name}},</p>
<p>Thank you for booking with Jungle Safari Adventures!</p>

<h2>Booking Details</h2>
<p><strong>Booking ID:</strong> {{booking_id}}</p>
<p><strong>Park:</strong> {{park_name}}</p>
<p><strong>Safari Date:</strong> {{safari_date}}</p>
<p><strong>Number of People:</strong> {{number_of_people}}</p>
<p><strong>Booked On:</strong> {{booking_date}} at {{booking_time}}</p>

<h2>Activities</h2>
<pre>{{activities_list}}</pre>

<h2>Payment Details</h2>
<p>Subtotal: {{subtotal}}</p>
<p>GST (18%): {{gst}}</p>
<h3>Total: {{total_amount}}</h3>

<hr>
<p>For any queries, contact us at {{support_email}} or {{support_phone}}</p>
<p>Visit us at {{website}}</p>
```

4. Click **"Save"**
5. **Note your Template ID** (e.g., `template_xyz789`)

### Step 4: Get Your Public Key

1. Click **"Account"** (your profile icon) → **"General"**
2. Find your **Public Key** under the "API Keys" section
3. Copy this key (e.g., `user_abc123xyz`)

### Step 5: Update Configuration File

Open `src/utils/emailService.ts` and update these values:

```typescript
const EMAILJS_CONFIG = {
  serviceId: 'YOUR_SERVICE_ID',     // e.g., 'service_abc123'
  templateId: 'YOUR_TEMPLATE_ID',   // e.g., 'template_xyz789'
  publicKey: 'YOUR_PUBLIC_KEY',     // e.g., 'user_abc123xyz'
};
```

### Step 6: Test It!

1. Make a test booking on your website
2. After submitting the booking form, check:
   - The confirmation page shows "✅ A confirmation email has been sent to [email]"
   - Check your email inbox for the booking confirmation

## Troubleshooting

### Email not sending?

1. **Check Console Errors**: Open browser DevTools (F12) and check for errors in the console
2. **Verify Configuration**: Make sure Service ID, Template ID, and Public Key are correct
3. **Check EmailJS Dashboard**: Log in to EmailJS and check if the emails are showing in your dashboard

### Still not working?

- Make sure you've connected your email account in EmailJS
- Check if you've exceeded the free tier limit (200 emails/month)
- Make sure your email template variables match exactly

## Contact

For any setup issues, contact:
- Email: support@junglesafari.com
- Phone: +91 9876543210