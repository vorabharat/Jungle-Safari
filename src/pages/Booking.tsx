import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { sendBookingConfirmationEmail, BookingEmailData } from '../utils/emailService';
import { motion } from 'framer-motion';
import { useSpring, animated } from 'react-spring';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const backgroundImages = [
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1470&q=80',
  'https://images.unsplash.com/photo-1519729556616-5b50b9c84a37?auto=format&fit=crop&w=1470&q=80',
  'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=1470&q=80',
  'https://images.unsplash.com/photo-1542432153-2bfd3c97b358?auto=format&fit=crop&w=1470&q=80'
];

interface Activity {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  icon: string;
}

interface BookingData {
  name: string;
  email: string;
  phone: string;
  date: string;
  people: string;
}

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const billRef = useRef<HTMLDivElement>(null);
  const activities: Activity[] = location.state?.activities || [{
    id: 'jeep-safari',
    name: 'Jeep Safari',
    description: 'Explore the jungle in a 4x4 jeep',
    duration: '3-4 hours',
    price: 1500,
    icon: '🚙'
  }];
  const parkName: string = location.state?.parkName || 'National Park';
  const heroImage = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1470&q=80';

  const [formData, setFormData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    people: '1',
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    date?: string;
  }>({});

  const [success, setSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const [emailSent, setEmailSent] = useState<boolean | null>(null);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotal = () => {
    const people = parseInt(formData.people);
    const activitiesTotal = activities.reduce((sum, act) => sum + act.price, 0);
    const subtotal = activitiesTotal * people;
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + tax;
    return { subtotal, tax, total, activitiesTotal };
  };

  const generateBookingId = () => {
    return 'BK' + Date.now().toString().slice(-8);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSendingEmail(true);
      
      const bookingId = generateBookingId();
      const { subtotal, tax, total, activitiesTotal } = calculateTotal();
      
      const booking = {
        bookingId,
        ...formData,
        activities,
        parkName,
        subtotal,
        tax,
        total,
        activitiesTotal,
        bookingDate: new Date().toLocaleDateString(),
        bookingTime: new Date().toLocaleTimeString(),
      };
      
      // Send confirmation email
      const emailData: BookingEmailData = {
        bookingId,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        people: parseInt(formData.people),
        parkName,
        activities: activities.map(act => ({ name: act.name, price: act.price, duration: act.duration })),
        subtotal,
        tax,
        total,
        bookingDate: new Date().toLocaleDateString(),
        bookingTime: new Date().toLocaleTimeString(),
      };
      
      try {
        const emailSuccess = await sendBookingConfirmationEmail(emailData);
        setEmailSent(emailSuccess);
      } catch (error) {
        console.error('Error sending email:', error);
        setEmailSent(false);
      }
      
      setIsSendingEmail(false);
      setBookingDetails(booking);
      setSuccess(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePrintBill = () => {
    window.print();
  };

  const handleDownloadBill = async () => {
    if (!billRef.current) return;
    
    try {
      const canvas = await html2canvas(billRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`Jungle-Safari-Bill-${bookingDetails?.bookingId || 'booking'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to download bill. Please try again.');
    }
  };

  const handleNewBooking = () => {
    navigate('/parks');
  };

  if (success && bookingDetails) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Bill/Invoice */}
          <div ref={billRef} className="bg-white rounded-2xl shadow-xl overflow-hidden print:shadow-none" id="bill">
            {/* Bill Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
              <p className="text-green-100">Thank you for your booking</p>
            </div>

            {/* Bill Content */}
            <div className="p-8">
              {/* Booking ID */}
              <div className="text-center mb-8 pb-6 border-b-2 border-dashed border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Booking ID</p>
                <p className="text-2xl font-bold text-green-600">{bookingDetails.bookingId}</p>
              </div>

              {/* Activities Details */}
              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <h2 className="text-2xl font-bold text-green-800 mb-4">{bookingDetails.parkName}</h2>
                <div className="space-y-3">
                  {bookingDetails.activities.map((act: Activity, index: number) => (
                    <div key={act.id} className="flex items-center gap-3 bg-white rounded-lg p-3">
                      <div className="text-3xl">{act.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-green-800">{act.name}</h3>
                        <p className="text-sm text-gray-600">{act.description}</p>
                        <p className="text-sm text-gray-500">⏱️ {act.duration}</p>
                      </div>
                      <div className="text-green-600 font-bold">₹{act.price.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Customer Details</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-500">Name:</span> {bookingDetails.name}</p>
                    <p><span className="text-gray-500">Email:</span> {bookingDetails.email}</p>
                    <p><span className="text-gray-500">Phone:</span> {bookingDetails.phone}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Booking Details</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-500">Date:</span> {bookingDetails.date}</p>
                    <p><span className="text-gray-500">People:</span> {bookingDetails.people}</p>
                  <p><span className="text-gray-500">Activities:</span> {bookingDetails.activities.length} selected</p>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Price Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      {bookingDetails.activities.length} Activity(ies) × {bookingDetails.people} person(s)
                    </span>
                    <span className="font-medium">₹{bookingDetails.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">GST (18%)</span>
                    <span className="font-medium">₹{bookingDetails.tax.toLocaleString()}</span>
                  </div>
                  <div className="border-t-2 border-dashed border-gray-300 pt-3 mt-3">
                    <div className="flex justify-between text-xl font-bold">
                      <span className="text-green-700">Total Amount</span>
                      <span className="text-green-600">₹{bookingDetails.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Info */}
              <div className="text-center text-sm text-gray-500 mb-6">
                <p>Booked on: {bookingDetails.bookingDate} at {bookingDetails.bookingTime}</p>
                {emailSent === true && (
                  <p className="mt-2 text-green-600 font-semibold">✅ A confirmation email has been sent to {bookingDetails.email}</p>
                )}
                {emailSent === false && (
                  <p className="mt-2 text-yellow-600">⚠️ Confirmation email could not be sent. Please contact us at vorab48@gmail.com</p>
                )}
                {emailSent === null && (
                  <p className="mt-2 text-gray-600">📧 Email confirmation pending...</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 print:hidden">
                <button
                  onClick={handlePrintBill}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  🖨️ Print Bill
                </button>
                <button
                  onClick={handleDownloadBill}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  📥 Download Bill
                </button>
                <button
                  onClick={handleNewBooking}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  🎫 Book Another Safari
                </button>
              </div>
            </div>

{/* Bill Footer */}
            <div className="bg-gradient-to-r from-green-900 to-blue-900 text-white p-8 text-center">
              <div className="flex flex-col md:flex-row justify-center gap-8 mb-6">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-green-200">support@junglesafari.com</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-green-200">+91 9876543210</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-green-200">123 Wildlife Ave, Nature City</p>
                  </div>
                </div>
              </div>
              <p className="text-green-200 mb-4">Thank you for choosing us for your wildlife experience!</p>
              <div className="flex flex-col md:flex-row justify-center gap-4 text-green-400">
                <span>🌿 Jungle Safari Adventures</span>
                <span>🌿 All rights reserved</span>
                <span>🌿 Created by Vora Bharat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Check if park was properly selected
if (!location.state?.parkName) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-r from-green-400 to-blue-400 bg-opacity-20 backdrop-blur-xl rounded-3xl border-4 border-white/20 shadow-2xl p-12">
            <div className="text-8xl mb-8 animate-pulse">🌳</div>
            <h2 className="text-5xl font-bold text-green-800 mb-6 text-shadow-lg">
              🌳 Select a Park First
            </h2>
            <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
              To book a safari, please first select a national park from our parks page. 
              Choose your adventure destination to continue with your booking.
            </p>
            <div className="flex justify-center">
              <button
                onClick={() => navigate('/parks')}
                className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-6 px-12 rounded-3xl font-bold text-2xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center gap-3"
              >
                <span className="animate-bounce">🎫</span> Select a Park
              </button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-500">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">🏞️</span>
                <span>Explore multiple parks</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">⏰</span>
                <span>Check availability</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">⭐</span>
                <span>Read reviews</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">📋</span>
                <span>Compare packages</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="relative overflow-hidden rounded-[2rem] mb-12 shadow-2xl mx-4 sm:mx-6 lg:mx-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/30 to-slate-950/90" />
        <div className="relative px-6 py-20 lg:px-16 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white shadow-xl shadow-black/20 backdrop-blur-sm">
              🔥 Premium Safari Booking
            </div>
            <h1 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_25px_45px_rgba(0,0,0,0.45)]">
              Welcome to Booking Our Park
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg sm:text-xl text-slate-100/90 leading-8">
              Your next wildlife adventure starts here. Reserve your safari at {parkName}, choose your date, invite your crew, and enjoy a seamless, unforgettable park experience.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: '🌿', label: 'Nature-First Safaris' },
                { icon: '📸', label: 'Picture-Perfect Routes' },
                { icon: '🛡️', label: 'Trusted Guide Support' },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/15 bg-white/10 px-5 py-5 backdrop-blur-sm text-left shadow-2xl shadow-black/20">
                  <p className="text-3xl">{item.icon}</p>
                  <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-200">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-white/90">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">🚌 Free pickup available</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">⭐ 4.9/5 guest rating</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">💼 All permits handled</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Summary - Order first on mobile */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="bg-white/95 border border-white/60 rounded-2xl shadow-xl p-6 sticky top-20 backdrop-blur-xl">
              <h2 className="text-xl font-bold text-green-800 mb-6">Booking Summary</h2>
              
              {/* Activities Card */}
              <div className="bg-green-50 rounded-xl p-4 mb-6">
                <h3 className="font-bold text-green-800 mb-3">{parkName}</h3>
                <div className="space-y-2">
                  {activities.map((act) => (
                    <div key={act.id} className="flex items-center gap-2 text-sm">
                      <span className="text-xl">{act.icon}</span>
                      <span className="flex-1 text-gray-700">{act.name}</span>
                      <span className="text-green-600 font-semibold">₹{act.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Calculation */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    ₹{calculateTotal().activitiesTotal.toLocaleString()} × {formData.people} person(s)
                  </span>
                  <span className="font-medium">₹{calculateTotal().subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="font-medium">₹{calculateTotal().tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-green-700">Total</span>
                    <span className="text-green-600">₹{calculateTotal().total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
                <p className="font-semibold mb-2">📋 Important Information:</p>
                <ul className="space-y-1 text-blue-700">
                  <li>• Please arrive 30 minutes before scheduled time</li>
                  <li>• Carry valid ID proof</li>
                  <li>• Wear comfortable clothes and shoes</li>
                  <li>• Follow safety instructions from guides</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/95 border border-white/60 rounded-2xl shadow-xl p-8 animate-fade-in backdrop-blur-xl">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="1234567890"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Safari Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of People
                  </label>
                  <select
                    name="people"
                    value={formData.people}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} Person{num > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSendingEmail}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2
                    ${isSendingEmail 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                    }
                  `}
                >
                  {isSendingEmail ? (
                    <>
                      <span className="animate-spin">⏳</span> Processing...
                    </>
                  ) : (
                    <>
                      Confirm Booking 🎫
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer for main booking page */}
      <footer className="bg-gradient-to-r from-green-900 to-blue-900 text-white p-8 text-center">
        <div className="flex flex-col md:flex-row justify-center gap-8 mb-6">
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">📧</span>
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-green-200">support@junglesafari.com</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">📞</span>
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-green-200">+91 9876543210</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl">📍</span>
            <div>
              <p className="font-semibold">Address</p>
              <p className="text-green-200">123 Wildlife Ave, Nature City</p>
            </div>
          </div>
        </div>
        <p className="text-green-200 mb-4">Thank you for choosing us for your wildlife experience!</p>
        <div className="flex flex-col md:flex-row justify-center gap-4 text-green-400">
          <span>🌿 Jungle Safari Adventures</span>
          <span>🌿 All rights reserved</span>
          <span>🌿 Created by Vora Bharat</span>
        </div>
      </footer>
    </div>
  );
};

export default Booking;
