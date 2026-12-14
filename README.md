# Subhajit Bera — Developer Portfolio

Personal portfolio website for **Subhajit Bera**, B.Tech Computer Science & Engineering student (6th Semester) at Swami Vivekananda University and aspiring Java developer.

Modified and cleaned directly from the uploaded HTML/CSS/JS portfolio template (`Bootstrap 4`, `jQuery`, `Font Awesome`, `Animated Headline`) with a dark navy/black theme, blue-and-purple accents, dark/light mode toggle, your real profile photo, and all 7 verified certificates with full-size lightbox preview.

---

## Folder Structure

```text
subhajit-bera-portfolio/
├── index.html                      # Main portfolio page (all 7 sections)
├── vercel.json                     # Static deployment configuration for Vercel
├── README.md                       # Setup, customization & deployment guide
├── assets/
│   └── README-RESUME.txt           # Drop Subhajit_Bera_Resume.pdf here
├── css/
│   ├── bootstrap.min.css           # Bootstrap grid & utilities
│   ├── font-awesome.min.css        # Icon library
│   ├── jquery.animatedheadline.css # Headline animation styles
│   ├── style.css                   # Base template styles
│   ├── skins/
│   │   └── blue.css                # Blue & purple accent rules
│   └── portfolio-theme.css         # Custom dark/light theme, cards & lightbox styles
├── fonts/                          # Font Awesome webfont files
├── img/
│   ├── favicon.svg                 # Custom "SB" monogram favicon
│   ├── leftimage-bg.jpg            # Subtle hero backdrop
│   ├── profile.jpg                 # Your profile photo
│   ├── projects/
│   │   ├── atm-simulator.svg       # ATM Simulator visual placeholder
│   │   └── votesecure.svg          # VoteSecure visual placeholder
│   └── certificates/
│       ├── nptel-programming-in-java.jpg
│       ├── saylor-cs201-data-structures.jpg
│       ├── asd-web-designing-html-css-js.jpg
│       ├── ibm-python-for-data-science.jpg
│       ├── ibm-voice-assistant-gpt3-watson.jpg
│       ├── infosys-basics-of-python.jpg
│       └── saylor-cs107-cpp-programming.jpg
└── js/
    ├── jquery-2.2.4.min.js
    ├── bootstrap.min.js
    ├── jquery.animatedheadline.js
    ├── modernizr.js
    ├── transition.js
    └── custom.js                   # 7-section routing, dark/light toggle, lightbox & form
```

---

## Run Locally

No build step or `npm install` is required.

### Option 1: VS Code Live Server (Recommended)
1. Open the `subhajit-bera-portfolio` folder in **VS Code**.
2. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Python Local Server
```bash
cd subhajit-bera-portfolio
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

## Remaining Placeholders to Update

1. **Resume PDF**: Place your resume at `assets/Subhajit_Bera_Resume.pdf`. The **Download Resume** button will automatically download it once present.
2. **Contact Details**: In `index.html` under `#contact`, replace `your.email@example.com` and `+91 XXXXX XXXXX` with your real email and phone number.
3. **VoteSecure GitHub Link**: In `index.html` under `#projects`, replace `href="#"` on the VoteSecure button with your repository URL and remove `data-placeholder-msg`.
4. **Live Contact Form (Optional)**: Connect a free [Formspree](https://formspree.io/) endpoint to `<form id="contact-form">` to receive form messages directly by email.
5. **Adding More Certificates Later**: Duplicate the commented card template at the bottom of `#certificates-grid` in `index.html`.

---

## Deploy to Vercel

### Method 1: Deploy via GitHub (Recommended)
1. Push `subhajit-bera-portfolio` to a GitHub repository.
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Select the repository, leave **Framework Preset** as `Other` and **Build Command** empty, and click **Deploy**.

### Method 2: Deploy via Vercel CLI
```bash
npm install -g vercel
cd subhajit-bera-portfolio
vercel --prod
```
