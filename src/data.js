/* ==========================================================================
   data.js — ALL of the site's content lives here.
   Edit this file to update your portfolio; you never need to touch the
   rest of the code. Anything marked TODO still needs your real information.
   ========================================================================== */

export const site = {
  name: 'Rishi Kumar Sah',
  handle: 'rishi0x1',
  role: 'Full Stack Systems and Cybersecurity',

  // The paragraph under the hero headline.
  intro:
    "I'm passionate about Full Stack Development and Cybersecurity, with a keen interest in Bug bounty hunting, CTFs, and open-source contributions. Always learning, building, and improving.",

  location: 'India', // TODO: your city, e.g. 'Pune, India'
  timezone: 'Asia/Kolkata', // for the live clocks

  email: 'rishi.sah1201@gmail.com', // the copy button and terminal `contact` command use it

  // TODO: put your resume at /public/resume.pdf, then set this to 'resume.pdf'.
  // The "Resume" button in the header appears once this is set.
  resume: '',

  links: [
    { label: 'GitHub', handle: 'Rishi0x1', url: 'https://github.com/Rishi0x1', icon: 'github' },
    { label: 'LinkedIn', handle: 'rishi0x1', url: 'https://www.linkedin.com/in/rishi0x1/', icon: 'linkedin' },
    { label: 'Twitter', handle: 'RishiSah1201', url: 'https://x.com/RishiSah1201', icon: 'twitter' },
  ],
};

/* Skills — `icon` must match a name in components/icons.js (skillIcons).
   `file` is the little filename shown on each tile. */
export const skills = [
  { name: 'C', icon: 'c', file: 'main.c' },
  { name: 'Java', icon: 'java', file: 'Main.java' },
  { name: 'Python', icon: 'python', file: 'exploit.py' },
  { name: 'Linux', icon: 'linux', file: '~/.bashrc' },
  { name: 'HTML', icon: 'html', file: 'index.html' },
  { name: 'CSS', icon: 'css', file: 'style.css' },
  { name: 'JavaScript', icon: 'js', file: 'app.js' },
  { name: 'Bash', icon: 'bash', file: 'recon.sh' },
  { name: 'SQL', icon: 'sql', file: 'users.sql' },
  { name: 'Git', icon: 'git', file: '.gitconfig' },
];

/* Experience — newest first. `end: 'Present'` marks a current role.
   `location` and `text` are optional; leave them '' to hide them. */
export const experience = [
  {
    role: 'Associate',
    org: 'Satoshi Lab (Next Tech Lab)',
    logo: 'logos/next-tech-lab.jpg', // optional: an image in /public; without it, initials are shown
    location: 'Amaravati, Andhra Pradesh, India',
    start: 'Oct 2026',
    end: 'Present',
    text: '', // TODO: one or two lines on what you do there
  },
];

/* What you're into — shown in the About section. */
export const interests = ['Cybersecurity', 'Bug bounty hunting', 'Full stack development'];
