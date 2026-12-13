/* Site settings and non-medical content.
   Medical content (stats, topic guides, tools) lives in data.content.js, which is generated
   from fact-checked research. Edit this file for names, billboards and team. */
window.SITE = {
  org: {
    name: "Signs of the Heart",
  },

  // Every "email us" button goes to all of these addresses at once.
  contact: {
    emails: ["nagisetty.ramcharan@gmail.com", "punjaniarmaan@gmail.com"], // Ramcharan and Armaan
  },

  // Call-to-action cards. Each button opens an email to the founders with this subject line.
  firstOne: {
    team: { title: "Join us", text: "Help us build this: research, design, outreach or putting up billboards.", cta: "Join us", subject: "I want to help build Signs of the Heart", body: "Hi,\n\nI'd like to help build Signs of the Heart. My name is ___ and I can help with ___.\n" },
    advisor: { title: "Be a medical advisor", text: "Are you a cardiologist, nurse or health educator? Help us review our guides.", cta: "Become an advisor", subject: "Medical advisor for Signs of the Heart", body: "Hi,\n\nI'm ___ (role: ___) and I'd be open to reviewing your heart health guides.\n" },
  },

  // Order and look of the condition posters on the homepage wall.
  // span: width on the 6-column wall. tone: poster colour. label/kicker: optional shorter text for the poster.
  wall: [
    { slug: "heart-failure", span: 4, tone: "red", tilt: -0.8, kicker: "Pumping problem" },
    { slug: "fmd-scad", span: 2, tone: "caution", tilt: 1.2, label: "FMD and SCAD" },
    { slug: "hypertension", span: 2, tone: "paper", tilt: 0.6, label: "High blood pressure" },
    { slug: "cholesterol", span: 2, tone: "ecg", tilt: -1 },
    { slug: "bp-and-cholesterol", span: 2, tone: "dark", tilt: 0.9, label: "Blood pressure + cholesterol" },
    { slug: "heart-attack-cpr", span: 3, tone: "dark", tilt: -0.5, label: "Heart attack, cardiac arrest and CPR" },
    { slug: "afib-stroke", span: 3, tone: "paper", tilt: 0.7 },
  ],

  billboards: {
    // 25 finished designs: 17 on the six condition topics and 8 on prevention (topic "prevention" has no guide page).
    // image = preview, file = full-size 4800 x 1400 JPG, svg = vector for print shops.
    // Every design carries the "In partnership with ASPC" badge.
    templates: [
      { id: "hf-A", title: "Heart failure", design: "Design A", topic: "heart-failure", image: "assets/billboards/hf-A.jpg", file: "assets/billboards/hf-A-full.jpg", svg: "assets/billboards/hf-A.svg", alt: "Breathless on stairs? Check your heart." },
      { id: "hf-B", title: "Heart failure", design: "Design B", topic: "heart-failure", image: "assets/billboards/hf-B.jpg", file: "assets/billboards/hf-B-full.jpg", svg: "assets/billboards/hf-B.svg", alt: "Swollen ankles? Ask about heart failure." },
      { id: "hf-C", title: "Heart failure", design: "Design C", topic: "heart-failure", image: "assets/billboards/hf-C.jpg", file: "assets/billboards/hf-C-full.jpg", svg: "assets/billboards/hf-C.svg", alt: "Need extra pillows to breathe? Tell your doctor." },
      { id: "fmd-A", title: "FMD and SCAD", design: "Design A", topic: "fmd-scad", image: "assets/billboards/fmd-A.jpg", file: "assets/billboards/fmd-A-full.jpg", svg: "assets/billboards/fmd-A.svg", alt: "Young. Healthy. Chest pain? Call 911." },
      { id: "fmd-B", title: "FMD and SCAD", design: "Design B", topic: "fmd-scad", image: "assets/billboards/fmd-B.jpg", file: "assets/billboards/fmd-B-full.jpg", svg: "assets/billboards/fmd-B.svg", alt: "Heartbeat in your ear? Tell a doctor." },
      { id: "fmd-C", title: "FMD and SCAD", design: "Design C", topic: "fmd-scad", image: "assets/billboards/fmd-C.jpg", file: "assets/billboards/fmd-C-full.jpg", svg: "assets/billboards/fmd-C.svg", alt: "“Too healthy for a heart attack.” Chest pain? Call 911." },
      { id: "bp-A", title: "High blood pressure", design: "Design A", topic: "hypertension", image: "assets/billboards/bp-A.jpg", file: "assets/billboards/bp-A-full.jpg", svg: "assets/billboards/bp-A.svg", alt: "BLOOD PRESSURE LIMIT 120/80. Stay under it. Check yours." },
      { id: "bp-B", title: "High blood pressure", design: "Design B", topic: "hypertension", image: "assets/billboards/bp-B.jpg", file: "assets/billboards/bp-B-full.jpg", svg: "assets/billboards/bp-B.svg", alt: "High blood pressure feels like nothing. Get it checked." },
      { id: "bp-C", title: "High blood pressure", design: "Design C", topic: "hypertension", image: "assets/billboards/bp-C.jpg", file: "assets/billboards/bp-C-full.jpg", svg: "assets/billboards/bp-C.svg", alt: "You check your tire pressure. Check your blood pressure." },
      { id: "chol-A", title: "Cholesterol", design: "Design A", topic: "cholesterol", image: "assets/billboards/chol-A.jpg", file: "assets/billboards/chol-A-full.jpg", svg: "assets/billboards/chol-A.svg", alt: "No symptoms. One blood test. Get your cholesterol checked." },
      { id: "chol-B", title: "Cholesterol", design: "Design B", topic: "cholesterol", image: "assets/billboards/chol-B.jpg", file: "assets/billboards/chol-B-full.jpg", svg: "assets/billboards/chol-B.svg", alt: "Your heart has no warning light. Get a cholesterol test." },
      { id: "chol-C", title: "Cholesterol", design: "Design C", topic: "cholesterol", image: "assets/billboards/chol-C.jpg", file: "assets/billboards/chol-C-full.jpg", svg: "assets/billboards/chol-C.svg", alt: "When was your last cholesterol test? Can't remember? Book one." },
      { id: "cpr-A", title: "Hands-only CPR", design: "Design A", topic: "heart-attack-cpr", image: "assets/billboards/cpr-A.jpg", file: "assets/billboards/cpr-A-full.jpg", svg: "assets/billboards/cpr-A.svg", alt: "Push hard. Push fast. 100–120 a minute. Call 911 first." },
      { id: "cpr-B", title: "Hands-only CPR", design: "Design B", topic: "heart-attack-cpr", image: "assets/billboards/cpr-B.jpg", file: "assets/billboards/cpr-B-full.jpg", svg: "assets/billboards/cpr-B.svg", alt: "Know “Stayin’ Alive”? You know CPR. Call 911. Push to the beat." },
      { id: "cpr-C", title: "Hands-only CPR", design: "Design C", topic: "heart-attack-cpr", image: "assets/billboards/cpr-C.jpg", file: "assets/billboards/cpr-C-full.jpg", svg: "assets/billboards/cpr-C.svg", alt: "Start CPR before help arrives. CPR right away: 2–3× the chance of survival. Call 911. Push hard and fast." },
      { id: "stroke-A", title: "AFib and stroke", design: "Design A", topic: "afib-stroke", image: "assets/billboards/stroke-A.jpg", file: "assets/billboards/stroke-A-full.jpg", svg: "assets/billboards/stroke-A.svg", alt: "Spot a stroke: BE FAST. Balance, Eyes, Face, Arms, Speech, Time: call 911." },
      { id: "stroke-B", title: "AFib and stroke", design: "Design B", topic: "afib-stroke", image: "assets/billboards/stroke-B.jpg", file: "assets/billboards/stroke-B-full.jpg", svg: "assets/billboards/stroke-B.svg", alt: "Face drooping? Ask them to smile. Uneven? Call 911. Every minute counts." },
      { id: "prev-A", title: "Prevention", design: "Design A", topic: "prevention", image: "assets/billboards/prev-A.jpg", file: "assets/billboards/prev-A-full.jpg", svg: "assets/billboards/prev-A.svg", alt: "Stop it before it starts. 80% of early heart disease and strokes are preventable. Get your heart checked." },
      { id: "prev-B", title: "Prevention", design: "Design B", topic: "prevention", image: "assets/billboards/prev-B.jpg", file: "assets/billboards/prev-B-full.jpg", svg: "assets/billboards/prev-B.svg", alt: "Do you know your numbers? Blood pressure, cholesterol, blood sugar. Three numbers. One checkup. Ask at your next checkup." },
      { id: "prev-C", title: "Prevention", design: "Design C", topic: "prevention", image: "assets/billboards/prev-C.jpg", file: "assets/billboards/prev-C-full.jpg", svg: "assets/billboards/prev-C.svg", alt: "Still up at 2 a.m.? Your heart needs 7 hours of sleep. Go to bed." },
      { id: "prev-D", title: "Prevention", design: "Design D", topic: "prevention", image: "assets/billboards/prev-D.jpg", file: "assets/billboards/prev-D-full.jpg", svg: "assets/billboards/prev-D.svg", alt: "The No. 1 killer in America? Heart disease. Book a heart check." },
      { id: "prev-E", title: "Prevention", design: "Design E", topic: "prevention", image: "assets/billboards/prev-E.jpg", file: "assets/billboards/prev-E-full.jpg", svg: "assets/billboards/prev-E.svg", alt: "Heart attacks don’t always look like the movies. Jaw or back pain. Nausea. Short of breath. Call 911." },
      { id: "prev-F", title: "Prevention", design: "Design F", topic: "prevention", image: "assets/billboards/prev-F.jpg", file: "assets/billboards/prev-F-full.jpg", svg: "assets/billboards/prev-F.svg", alt: "Most of your salt is already in the food. Check the label." },
      { id: "prev-G", title: "Prevention", design: "Design G", topic: "prevention", image: "assets/billboards/prev-G.jpg", file: "assets/billboards/prev-G-full.jpg", svg: "assets/billboards/prev-G.svg", alt: "A brisk walk. 30 minutes. 5 days a week. It lowers your risk of heart disease." },
      { id: "prev-H", title: "Prevention", design: "Design H", topic: "prevention", image: "assets/billboards/prev-H.jpg", file: "assets/billboards/prev-H-full.jpg", svg: "assets/billboards/prev-H.svg", alt: "Vaping hits your heart too. Nicotine raises your heart rate and blood pressure. Quit for your heart." },
    ],
    size: "48 × 14 ft billboard bulletin",
    // Every design also comes in these shapes, re-laid out for each one (not cropped).
    // Files: assets/billboards/formats/<id>-<format>.jpg / .svg / -thumb.jpg (billboard uses the main files above).
    formatDir: "assets/billboards/formats/",
    formats: [
      { id: "billboard", label: "Billboard", ratio: "48 × 14", use: "Roadside billboards" },
      { id: "square", label: "Square", ratio: "1:1", use: "Instagram and Facebook posts" },
      { id: "portrait", label: "Portrait", ratio: "4:5", use: "Instagram feed, flyers, posters" },
      { id: "story", label: "Story", ratio: "9:16", use: "Stories, Reels, TikTok, phone screens" },
      { id: "wide", label: "Widescreen", ratio: "16:9", use: "TV screens, slides, YouTube" },
    ],
  },

  // Partner organisations, shown as cards next to "Join us" on the homepage. Logos live in assets/partners/.
  partners: [
    { name: "American Society for Preventive Cardiology", short: "ASPC", label: "In partnership with", logo: "assets/partners/aspc-logo.png",
      text: "ASPC has joined us as a partner. Their logo is on every billboard design." },
  ],

  // Team. Photos live in assets/team/.
  team: [
    { name: "Ramcharan Nagisetty", role: "Co-founder", photo: "assets/team/ramcharan.jpg?v=2" },
    { name: "Armaan Punjani", role: "Co-founder", photo: "assets/team/armaan.jpg?v=2" },
  ],

};
