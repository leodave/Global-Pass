import { Booking } from "./types";

export const services: Booking[] = [
  // Study Abroad Payments
  { id: "s01", name: "Tuition Fee Payment", description: "Pay your university tuition fees to any institution worldwide. We handle the international transfer securely.", amount: 500.00, currency: "EUR", otherDetails: "Amount varies per university. Contact us with your invoice." },
  { id: "s02", name: "University Deposit Payment", description: "Secure your university admission by paying the required deposit on time.", amount: 250.00, currency: "EUR", otherDetails: "Provide your admission letter and payment details." },
  { id: "s03", name: "Application Fee Payment", description: "Pay university or college application fees to institutions that require international payment methods.", amount: 75.00, currency: "EUR", otherDetails: "Covers single application. Bundle discounts available." },
  { id: "s04", name: "Exam Registration (IELTS, TOEFL, GRE)", description: "Register and pay for international exams including IELTS, TOEFL, GRE, SAT, and GMAT.", amount: 260.00, currency: "EUR", otherDetails: "Price varies by exam type and location." },
  { id: "s05", name: "Student Housing Reservation", description: "Pay deposits and reservation fees for student accommodation abroad.", amount: 300.00, currency: "EUR", otherDetails: "Provide housing provider details and invoice." },

  // Digital Subscription Payments
  { id: "s06", name: "Netflix / Spotify Subscription", description: "Subscribe or renew your Netflix, Spotify, or other streaming service accounts.", amount: 15.99, currency: "EUR", otherDetails: "Monthly or annual plans available." },
  { id: "s07", name: "Adobe / Microsoft / Canva", description: "Pay for Adobe Creative Cloud, Microsoft 365, Canva Pro, and other productivity tools.", amount: 54.99, currency: "EUR", otherDetails: "Monthly or annual billing." },
  { id: "s08", name: "AI Tools Subscription", description: "Subscribe to ChatGPT Plus, Claude Pro, Midjourney, and other AI platforms.", amount: 20.00, currency: "EUR", otherDetails: "Monthly billing. Provide account details." },
  { id: "s09", name: "App Store / Google Play", description: "Purchase apps, games, or in-app content from Apple App Store or Google Play.", amount: 10.00, currency: "EUR", otherDetails: "Amount varies. Gift cards also available." },
  { id: "s10", name: "Domains & Hosting Renewals", description: "Renew your domain names, web hosting, and SSL certificates.", amount: 30.00, currency: "EUR", otherDetails: "Supports GoDaddy, Namecheap, Vercel, Netlify, etc." },
  { id: "s11", name: "Online Course Subscription", description: "Pay for courses on Udemy, Coursera, Skillshare, LinkedIn Learning, and more.", amount: 29.99, currency: "EUR", otherDetails: "Single course or subscription plans." },

  // Freelancer & Remote Work
  { id: "s12", name: "Freelance Platform Fees", description: "Pay membership or service fees on Upwork, Fiverr, Toptal, and other freelance platforms.", amount: 20.00, currency: "EUR", otherDetails: "Connects or membership fees." },
  { id: "s13", name: "Developer Tools", description: "Subscribe to JetBrains, GitHub Pro, Vercel Pro, AWS, and other developer tools.", amount: 25.00, currency: "EUR", otherDetails: "Monthly or annual plans." },
  { id: "s14", name: "Portfolio & Domain Hosting", description: "Set up and pay for your professional portfolio website and custom domain.", amount: 15.00, currency: "EUR", otherDetails: "Includes domain + hosting setup." },
  { id: "s15", name: "Professional Certifications", description: "Pay for professional certification exams like AWS, Google Cloud, PMP, and more.", amount: 150.00, currency: "EUR", otherDetails: "Price varies by certification." },
  { id: "s16", name: "LinkedIn Premium", description: "Subscribe to LinkedIn Premium Career, Business, or Sales Navigator plans.", amount: 29.99, currency: "EUR", otherDetails: "Monthly billing." },

  // Gaming & Entertainment
  { id: "s17", name: "PlayStation / Xbox Store", description: "Purchase games, DLCs, and subscriptions from PlayStation Store or Xbox Marketplace.", amount: 59.99, currency: "EUR", otherDetails: "Gift cards and direct purchases available." },
  { id: "s18", name: "Steam Game Purchases", description: "Buy games, bundles, and in-game items on Steam.", amount: 39.99, currency: "EUR", otherDetails: "Steam wallet top-ups also available." },
  { id: "s19", name: "In-Game Currency", description: "Purchase V-Bucks (Fortnite), FIFA Points, Robux, and other in-game currencies.", amount: 19.99, currency: "EUR", otherDetails: "Specify game and amount needed." },
  { id: "s20", name: "YouTube Premium / Disney+", description: "Subscribe to YouTube Premium, Disney+, HBO Max, and other streaming platforms.", amount: 13.99, currency: "EUR", otherDetails: "Individual or family plans." },
  { id: "s21", name: "Streaming Upgrades & Add-ons", description: "Upgrade your existing streaming plans or add premium channels and features.", amount: 9.99, currency: "EUR", otherDetails: "Provide current plan details." },

  // Online Shopping & Delivery
  { id: "s22", name: "Amazon / AliExpress / eBay", description: "Purchase products from Amazon, AliExpress, eBay, and other international marketplaces.", amount: 50.00, currency: "EUR", otherDetails: "Share product link and we handle the purchase." },
  { id: "s23", name: "Personal Electronics & Gadgets", description: "Buy phones, laptops, accessories, and gadgets from international stores.", amount: 200.00, currency: "EUR", otherDetails: "Amount varies. Provide product details." },
  { id: "s24", name: "Books & Study Materials", description: "Purchase textbooks, e-books, and study materials from international publishers.", amount: 35.00, currency: "EUR", otherDetails: "Kindle, Amazon, Chegg, etc." },
  { id: "s25", name: "Clothing & Fashion Items", description: "Shop from international fashion brands and retailers.", amount: 75.00, currency: "EUR", otherDetails: "Provide store link and item details." },
  { id: "s26", name: "Shipping & Forwarding Fees", description: "Pay for international shipping, package forwarding, and customs fees.", amount: 40.00, currency: "EUR", otherDetails: "DHL, FedEx, UPS, and freight forwarders." },

  // Relocation & Setup Payments
  { id: "s27", name: "Accommodation Booking Deposit", description: "Pay deposits for apartments, Airbnb, or temporary housing when relocating abroad.", amount: 350.00, currency: "EUR", otherDetails: "Provide booking confirmation and payment link." },
  { id: "s28", name: "Temporary Housing Reservation", description: "Reserve short-term housing, hostels, or co-living spaces in your destination city.", amount: 200.00, currency: "EUR", otherDetails: "Weekly or monthly stays." },
  { id: "s29", name: "Transport Card Setup", description: "Pay for public transport cards, metro passes, and commuter subscriptions abroad.", amount: 50.00, currency: "EUR", otherDetails: "City-specific transport cards." },
  { id: "s30", name: "SIM / Onboarding Services", description: "Purchase international SIM cards, eSIMs, and onboarding service packages.", amount: 25.00, currency: "EUR", otherDetails: "Airalo, Holafly, local carriers." },

  // Travel & Hotel Bookings
  { id: "s31", name: "International Flight Booking", description: "Book international flights through any airline or travel agency.", amount: 450.00, currency: "EUR", otherDetails: "Provide flight details or let us find the best deal." },
  { id: "s32", name: "Hotel Reservation", description: "Book hotels on Booking.com, Airbnb, Expedia, and other platforms.", amount: 120.00, currency: "EUR", otherDetails: "Share booking link and dates." },
  { id: "s33", name: "Travel Insurance", description: "Purchase travel insurance for international trips, study abroad, or relocation.", amount: 80.00, currency: "EUR", otherDetails: "Single trip or annual coverage." },
  { id: "s34", name: "Event & Conference Tickets", description: "Buy tickets for international events, conferences, concerts, and exhibitions.", amount: 100.00, currency: "EUR", otherDetails: "Provide event details and ticket type." },
  { id: "s35", name: "Car Rental Reservation", description: "Reserve rental cars through Hertz, Enterprise, Sixt, and other providers.", amount: 65.00, currency: "EUR", otherDetails: "Provide dates, location, and car preference." },

  // Other / Custom Payment
  { id: "s36", name: "Custom International Payment", description: "Any international payment you need — tell us what to pay and we handle it securely.", amount: 0.00, currency: "EUR", otherDetails: "Contact us with payment details. Amount set after review." },
  { id: "s37", name: "Donations & Crowdfunding", description: "Make donations to GoFundMe, Patreon, charities, or crowdfunding campaigns worldwide.", amount: 25.00, currency: "EUR", otherDetails: "Provide campaign or charity link." },
  { id: "s38", name: "Recurring Payment Setup", description: "Set up recurring international payments for subscriptions, rent, or services.", amount: 10.00, currency: "EUR", otherDetails: "Monthly management fee. Payment amount separate." },
];

export function getServiceById(id: string): Booking | undefined {
  return services.find((s) => s.id === id);
}
