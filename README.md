# CHAMPANERI & CO - Chartered Accountants Website

A modern, responsive website for CHAMPANERI & CO, a professional chartered accountants firm providing expert audit, taxation, and advisory services.

## 🏢 About CHAMPANERI & CO

CHAMPANERI & CO is a Chartered Accountants firm revered for professional ethos and technical expertise. With over 10 years of experience and a team of highly competent professionals, we provide efficacious solutions to our clients' needs, running into deep engagements.

**Location:** 220, City Centre, Mandal - Viramgam Rd, opp. Taluka Seva Sadan, Akshar Nagar, Axar Nagar, Viramgam, Gujarat 382150

**Phone:** 097222 48894

**Business Hours:** Mon – Sat: 9:30 AM – 6:30 PM (Typical)

## 🌐 Website Features

### Navigation
- Fixed navigation bar with dropdown menu for easy access to all sections
- Responsive design for desktop, tablet, and mobile devices
- Smooth scroll animations and transitions

### Sections

1. **Hero Section** - Eye-catching introduction with call-to-action
2. **About Section** - Firm overview, values, and why businesses trust us
3. **Why Choose Us** - Key benefits and ready-to-work consultation box
4. **Services Section** - Comprehensive list of 7 service categories:
   - GST & Indirect Tax Services
   - Income Tax & TDS Services
   - Accounting & Bookkeeping
   - Audit & Assurance
   - Business Registration & Compliance
   - Financial & Business Advisory
   - Litigation & Representation

5. **Team Section** - Meet our experienced professionals:
   - Ritesh Champaneri - Founder & Chartered Accountant
   - Niraj Champaneri - Senior Tax Consultant
   - Devang Champaneri - Audit & Advisory Lead

6. **Contact Section** - Google Maps integration and Web3Forms contact form
7. **Footer** - Quick links, services, and contact information

### Interactive Features
- Web3Forms integration for email submissions
- Success/error message notifications
- Scroll-triggered animations
- Mobile-responsive hamburger menu
- Maps integration showing office location
- Google Maps link for navigation

## 📁 Project Structure

```
Champaneri & Co/
├── index.html                 # Main website file
├── README.md                  # Project documentation
├── src/
│   ├── pictures/             # Image assets
│   │   ├── logo.jpeg
│   │   ├── about1.jpeg
│   │   └── about2.jpeg
│   ├── hero-animation.js     # Hero section animations
│   └── animations.js         # Additional animations (if needed)
```

## 🛠 Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **JavaScript** - Interactive features and form handling
- **Tailwind Config** - Custom color scheme and typography
- **Font Awesome** - Icon library for UI elements
- **Google Fonts** - Playfair Display and Manrope typography
- **Web3Forms** - Backend form submission and email notifications

## 🎨 Color Scheme

- **Primary Color:** #2D0A1E (Deep Wine)
- **Secondary Color:** #9B7B2C (Gold)
- **Secondary Container:** #E8B4B8 (Light Rose)
- **Surface:** #FDF8F6 (Off White)
- **Success:** #00A673 (Green)
- **Error:** #BA1A1A (Red)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1920px and above)
- Laptop (1280px - 1919px)
- Tablet (768px - 1279px)
- Mobile (360px - 767px)

## 📝 Contact Form

The contact form is powered by **Web3Forms** API with the following features:
- Automatic email notifications
- Bot detection (honeypot field)
- Success/error message feedback
- Form validation
- Responsive input styling

**Access Key:** `6562fa7c-1b0c-4853-8d46-2acffc08fa75`

### Form Fields:
1. Full Name (required)
2. Email Address (required)
3. Phone Number (required)
4. Message (required)

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- No build tools required
- No backend server required (uses Web3Forms for email)

### Installation

1. Clone or download this repository
2. Navigate to the project folder
3. Open `index.html` in your web browser

### Development

- All CSS is embedded in the HTML file using Tailwind CSS
- JavaScript is included in the HTML file for simplicity
- Images should be placed in `src/pictures/` folder
- JS files should be placed in `src/` folder

## 📧 Email Configuration

The contact form automatically sends submissions to the configured email address through Web3Forms:

1. Visit [Web3Forms Dashboard](https://web3forms.com)
2. Log in with your account
3. Set up email receivers for the access key: `6562fa7c-1b0c-4853-8d46-2acffc08fa75`
4. Configure auto-reply emails (optional)

## 🔗 Social Integration

- Phone link: `tel:09722248894`
- Email links to team members
- Google Maps integration with office location

## ✨ Key Features

✅ Fully responsive design  
✅ Web3Forms email integration  
✅ Smooth scroll animations  
✅ Mobile navigation menu  
✅ Interactive service cards  
✅ Team member profiles  
✅ Google Maps integration  
✅ Contact form with validation  
✅ Success/error notifications  
✅ Professional branding  

## 📋 File Sizes & Performance

- Lightweight HTML file with embedded styles
- Uses CDN for external libraries (Tailwind, Font Awesome, GSAP)
- Optimized images for web
- Lazy loading for iframe content

## 🔒 Security

- HTTPS recommended for deployment
- Form spam protection via honeypot field
- No sensitive data stored in frontend
- CORS-friendly Web3Forms integration

## 📞 Support & Contact

For inquiries:
- **Phone:** 097222 48894
- **Emails:**
  - Ritesh: champaneri.ca@gmail.com
  - Niraj: njchampaneri18@gmail.com
  - Devang: devanghc@gmail.com

## 📄 License

This website is the property of CHAMPANERI & CO. All rights reserved.

## 🌟 Credits

- Built with Tailwind CSS
- Font Awesome Icons
- GSAP Animation Library
- Typed.js for text animations
- Web3Forms for form submissions
- Google Fonts typography

---

**Last Updated:** 2026-07-04  
**Version:** 2.0 (Restructured with src folder organization)

To use your own form:

1. Create a new form on Google Forms.
2. Click `Send` > `< >` embed and copy the iframe URL.
3. Replace `src="https://docs.google.com/forms/d/e/1FAIpQLSe52jY69fn0q-ey..."` in `contact.html`.

## 🎨 Design Notes

- The hero uses a gradient overlay and glow, inspired by Antigravity-style micro interactions.
- Page typography uses `Manrope` and `Inter` web fonts for modernization.
- Uses the Tailwind CDN for rapid utility class styling.

## 🛠️ Customization

- Change colors in the inline CSS under the `<style>` block in each HTML file.
- Adjust hero animation sensitivity in the `mousemove` listener logic.
- Add more services or updates in the service card section in `index.html`.

## ✅ What’s completed

- Cursor-based hero animation + background transitions are active.
- Google Forms embedded and styled responsively.
- Excess Formspree fallback is removed to keep clean UX.

## 🙌 Contributions

1. Fork the repository
2. Create a new branch (`git checkout -b feature-branch`)
3. Commit updates (`git commit -m "Add feature"`)
4. Push changes (`git push origin feature-branch`)
5. Open a PR and describe what changed

## 📄 License

Add your preferred open-source license (MIT, GPL, etc.) to `LICENSE` and note it here.

---

Built with HTML, CSS, and vanilla JavaScript for plugin-free lightweight performance.