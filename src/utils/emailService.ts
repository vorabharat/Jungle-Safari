import emailjs from '@emailjs/browser';

// EmailJS Configuration
// IMPORTANT: Replace these with your actual EmailJS credentials
// Sign up at https://www.emailjs.com/ to get these values
const EMAILJS_CONFIG = {
  serviceId: 'service_43gncoe',    // Replace with your EmailJS Service ID
  templateId: 'template_8p3698h', // Replace with your EmailJS Template ID
  publicKey: 'FYA1KUmd2QSC1cZpk',           // Replace with your EmailJS Public Key
};

// Initialize EmailJS with the public key
emailjs.init(EMAILJS_CONFIG.publicKey);

export interface BookingEmailData {
  bookingId: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  people: number;
  parkName: string;
  activities: Array<{ name: string; price: number; duration: string }>;
  subtotal: number;
  tax: number;
  total: number;
  bookingDate: string;
  bookingTime: string;
}

/**
 * Send booking confirmation email to the customer
 */
export const sendBookingConfirmationEmail = async (bookingData: BookingEmailData): Promise<boolean> => {
  try {
    // Validate EmailJS configuration
    if (!EMAILJS_CONFIG.serviceId || !EMAILJS_CONFIG.templateId || !EMAILJS_CONFIG.publicKey) {
      console.error('EmailJS configuration is incomplete. Please check emailService.ts');
      return false;
    }

    // Template variables that will be replaced in your EmailJS email template
    const templateParams = {
      // Customer info
      to_email: bookingData.email,
      to_name: bookingData.name,
      
      // Booking details
      booking_id: bookingData.bookingId,
      park_name: bookingData.parkName,
      safari_date: bookingData.date,
      number_of_people: bookingData.people,
      booking_date: bookingData.bookingDate,
      booking_time: bookingData.bookingTime,
      
      // Activities list (as formatted string)
      activities_list: bookingData.activities
        .map((act) => `• ${act.name} - ₹${act.price.toLocaleString()}`)
       .join('<br>'),
      
      // Price breakdown
      subtotal: `₹${bookingData.subtotal.toLocaleString()}`,
      gst: `₹${bookingData.tax.toLocaleString()}`,
      total_amount: `₹${bookingData.total.toLocaleString()}`,
      
      // Contact info
      phone: bookingData.phone,
      support_email: 'vorab48@gmail.com',
      support_phone: '+91 9876543210',
      
      // Website
      website: 'www.junglesafari.com',
    };

    console.log('Sending email with params:', templateParams);
    console.log('Using EmailJS config:', { serviceId: EMAILJS_CONFIG.serviceId, templateId: EMAILJS_CONFIG.templateId });

    // Send email using EmailJS
    // Note: to_email must be configured in your EmailJS template's "To Email" field as {{to_email}}
    const result = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    );

    console.log('Booking confirmation email sent successfully!', result);
    return true;
  } catch (err: any) {
    console.error('Failed to send booking confirmation email:', err);
    if (err) {
      console.error('Error details:', JSON.stringify(err, null, 2));
      if (err.status) {
        console.error('Error status:', err.status);
      }
      if (err.text) {
        console.error('Error text:', err.text);
      }
      if (err.message) {
        console.error('Error message:', err.message);
      }
    }
    return false;
  }
};

export default emailjs;
