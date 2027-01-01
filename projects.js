/* The project catalog. Everything in this file is public: keep private links, client data and notes out of it.
   To add a project, copy one entry, give it a new slug, and put its pictures in assets/. README.md explains each field. */
window.PROJECTS = [
  { slug: 'bookabby', title: 'BookAbby', category: 'Apps', status: 'Live', tab: 'BookAbby', linkText: 'bookabby.com',
    summary: 'The shared booking and consultation app for my two studios.',
    cover: { src: 'assets/bookabby.webp', at: '10% 0', w: 1374, h: 784, alt: 'BookAbby open to its service menu' },
    need: 'ABBY & Company and I Brow Your Browz each have their own identity. I wanted clients of both to explore services and plan a visit in one place.',
    role: 'Founder and builder',
    built: ['One service menu for skin treatments, facials, enhancements and permanent makeup', 'A four-step path: service, date and time, details, then review', 'Consultations in person or by video for clients who aren’t sure where to start', 'Packages, gift cards and a page where clients manage their own appointments', 'Abby, the AI concierge, on hand to answer questions'],
    screens: [
      { src: 'assets/bookabby-phone.webp', w: 485, h: 766, alt: 'BookAbby on a phone', note: 'The service menu on a phone' },
      { src: 'assets/bookabby-artist.webp', w: 1374, h: 868, alt: 'The Meet the Artist page in BookAbby', note: 'Meet the Artist, so clients know who they’re booking with' }],
    link: { href: 'https://bookabby.com', label: 'Visit BookAbby' } },

  { slug: 'abby-ai-concierge', title: 'Abby, AI Concierge', category: 'AI agents', status: 'Live', tab: 'Abby AI',
    summary: 'The virtual concierge for my two studios, with her own look, voice and personality.',
    cover: { src: 'assets/abby-cover.webp', w: 1400, h: 1000, alt: 'Abby, a robot with long red hair, green eyes and a cream and gold body, seated at a desk' },
    need: 'Clients have questions at every hour, and a cold chatbot was never going to feel like my studio. So I created Abby. She talks with clients, answers from what I taught her, and passes messages on to me.',
    role: 'Creator and builder',
    built: ['Her character, from the name and red hair to the cream and gold finish', 'Conversation by voice or chat, in several languages', 'Knowledge from my own treatment menu, care guides and policies', 'Clear limits. She never gives medical advice, and she tells clients when to contact their physician', 'A home on every one of my websites'],
    film: { src: 'https://abbybooking.com/wp-content/uploads/2026/12/abby-welcome.mp4', poster: 'assets/abby-welcome-poster.webp', w: 880, h: 1008, label: 'Abby’s welcome video', note: 'Press play to hear her say hello' },
    chat: 'Chat with Abby' },

  { slug: 'brand-identity', title: 'Complete Brand Identities', category: 'Branding', status: 'Live', tab: 'Brand Identity', linkText: 'abbybooking.com',
    summary: 'The look, the voice, the tone, the feel and the whole digital footprint.',
    cover: { src: 'assets/logos.webp', fit: true, w: 1200, h: 920, alt: 'The ABBY & Company, I Brow Your Browz and ABBY Training logos in black and gold' },
    need: 'A logo is the small part. I recreate the entire image: how a brand looks, how it sounds, and how it feels the moment you find it. Then I carry that through everything people see online, and help elevate it to the next level. Here is the one I know best, my own.',
    role: 'Founder and brand designer',
    built: ['The names, and the story behind them. ABBY is Art & Beauty by Yasmine', 'The look: black lettering, one gold moment in every name, and a white gardenia', 'The voice and tone: warm, calm and polished, from the first page to Abby, the AI concierge', 'The feel: clean, elegant and quietly luxurious', 'The digital footprint: two websites, one booking app, and a concierge who greets you on all of them'],
    link: { href: 'https://abbybooking.com', label: 'Visit ABBY & Company' } },

  { slug: 'client-booking', title: 'ABBY × IBYB Client Booking', category: 'Apps', status: 'Archived', tab: 'Client Booking', linkText: 'bookabby.com',
    summary: 'An early client-facing booking build for both studio brands.',
    cover: { src: 'assets/logos-two.webp', fit: true, w: 1200, h: 640, alt: 'The ABBY & Company and I Brow Your Browz logos' },
    need: 'An earlier version of one booking page for both studios. Bookings now happen at BookAbby.',
    role: 'Founder and builder',
    link: { href: 'https://bookabby.com', label: 'Book at BookAbby' } },

  { slug: 'wheel-demo', title: 'Wheel of Luxury · Portfolio Demo', category: 'Interactive', status: 'Live', tab: 'Wheel Demo', linkText: 'Play the demo',
    summary: 'A free interactive demo featuring both studio brands and simulated prizes.',
    cover: { src: 'assets/wheel.webp', w: 924, h: 632, alt: 'A gold prize wheel in burgundy, green and cream with a velvet bow' },
    need: 'A version of my holiday campaign that anyone can play. Spins are free and unlimited, and every prize is simulated, so nothing can be won or redeemed.',
    role: 'Founder and builder',
    link: { href: 'https://wheel-of-luxury-portfolio.sillyblade3.chatgpt.site', label: 'Spin the demo' } },

  { slug: 'abby-and-company', title: 'ABBY & Company', category: 'Websites', status: 'Live', tab: 'ABBY & Co', linkText: 'abbybooking.com',
    summary: 'A digital home for Art & Beauty by Yasmine, with a treatment menu, gallery and consultation pathway.',
    cover: { src: 'assets/abby.webp', at: '0 0', w: 1374, h: 831, alt: 'The ABBY & Company homepage with a white gardenia' },
    need: 'ABBY stands for Art & Beauty by Yasmine. The site had to feel like the studio does: calm, clean and luxurious.',
    role: 'Founder and builder',
    built: ['A treatment menu that opens straight into the matching section of BookAbby', 'A gallery, and care guidance for before and after a visit', 'A clear route to a consultation for anyone who is undecided', 'Abby, the AI concierge, on hand to answer questions'],
    screens: [
      { src: 'assets/abby-services.webp', w: 1294, h: 533, alt: 'Three service cards on the ABBY & Company site', note: 'Services lead with real studio photography' },
      { src: 'assets/abby-phone.webp', w: 485, h: 838, alt: 'The ABBY & Company homepage on a phone', note: 'The homepage on a phone' }],
    link: { href: 'https://abbybooking.com', label: 'Visit ABBY & Company' } },

  { slug: 'abby-academy-esthetics', title: 'ABBY Academy · Esthetics', category: 'Education', status: 'In progress', tab: 'Esthetics', ask: true,
    summary: 'An 800-hour esthetics course in 32 guided weeks, with quick checks and progress tracking.',
    cover: { src: 'assets/academy.webp', at: '100% 50%', w: 1440, h: 760, alt: 'The ABBY Academy esthetics home page with a close portrait of a model' },
    need: 'I wanted students to open the app and start learning right away. Each week has a short lesson, the points to remember, studio practice and one quick question.',
    role: 'Educator and builder',
    built: ['32 weekly lessons, from infection control to the final assessment', 'A 75-hour focus on brow and body waxing, and 50 hours on lash and brow enhancements', 'A quick check every week, and a 12-question study quiz', 'A progress page that remembers where the student left off'],
    screens: [
      { src: 'assets/academy-course.webp', w: 1400, h: 875, alt: 'The course list with numbered weeks', note: 'The course, week by week' },
      { src: 'assets/academy-lesson.webp', w: 780, h: 1560, alt: 'The eyebrow waxing lesson on a phone', note: 'A lesson on a phone' }] },

  { slug: 'abby-academy', title: 'ABBY Academy · Permanent Makeup', category: 'Education', status: 'In progress', tab: 'PMU Academy', ask: true,
    summary: 'An online course with 48 lessons and a studio for drawing hair strokes.',
    cover: { src: 'assets/academy-pmu.webp', at: '100% 50%', w: 1440, h: 760, alt: 'The permanent makeup academy home page with a close view of hair-stroke brows' },
    need: 'Brow work is learned by looking, drawing and talking it through. I wanted one place where a student can read a short lesson, practice the shape and keep her best work.',
    role: 'Educator and builder',
    built: ['29 foundation lessons, from safety to long-term care','19 specialty studies in brows, eyeliner, lips, 3D areolas and fine line', 'A Brow Studio with mapping guides, four browns and strokes that taper like real hair', 'Two questions after every lesson, and a 20-question final', 'A portfolio for saved drawings, notes and a practice journal'],
    screens: [
      { src: 'assets/academy-pmu-lesson.webp', w: 780, h: 1560, alt: 'The Nano Browz study on a phone', note: 'A specialty study on a phone' }] },

  { slug: 'weekly-edit', title: 'The Weekly Edit', category: 'Studio tools', status: 'In progress', tab: 'Weekly Edit', ask: true,
    summary: 'A planning studio for ABBY & Company’s weekly video content.',
    need: 'A private workspace where I plan each week’s videos for ABBY & Company.',
    role: 'Founder and builder' },

  { slug: 'lily-and-wings', title: 'Lily and Wings That Grew', category: 'Interactive', status: 'In progress', tab: 'Lily & Wings', ask: true,
    summary: 'An illustrated digital storybook with a page-turning reader.',
    cover: { src: 'assets/lily.webp', w: 1200, h: 1200, alt: 'Lily sitting in a sunny garden, offering a yellow flower to a smiling white duck' },
    need: 'I wrote a children’s story and wanted it to feel like a real book on a screen, with pages you turn and pictures you can look at up close.',
    role: 'Author and builder',
    built: ['An illustrated story told page by page', 'A reader that works by swipe or by arrow', 'Full-size views of every illustration', 'A companion coloring book'] },

  { slug: 'lily-review-studio', title: 'Lily & Wings Review Studio', category: 'Interactive', status: 'In progress', tab: 'Lily Studio', ask: true,
    summary: 'A companion workspace for version review, narration and coloring.',
    need: 'The workroom behind the storybook, where I compare versions, listen to the narration and test the coloring pages.',
    role: 'Author and builder' },

  { slug: 'wheel-black-friday', title: 'Wheel of Luxury · Black Friday', category: 'Interactive', status: 'Archived', tab: 'Black Friday', ask: true,
    summary: 'A branded spin-to-win campaign for ABBY & Company and I Brow Your Browz.',
    cover: { src: 'assets/black-friday.webp', phone: 'assets/black-friday-phone.webp', w: 1199, h: 778, alt: 'Black Friday raffle poster: Yasmine Hass in burgundy velvet and pearls, drawing a brow on the Mona Lisa' },
    need: 'A Black Friday edition of the wheel, shared by both studios. The free demo shows how the wheel works.',
    role: 'Founder and builder',
    more: { slug: 'wheel-demo', label: 'See the free demo' } },

  { slug: 'wheel-christmas', title: 'Wheel of Luxury · Christmas Edition', category: 'Interactive', status: 'Archived', tab: 'Christmas', ask: true,
    summary: 'A separate holiday campaign for both studios.',
    cover: { src: 'assets/wheel-christmas.webp', at: '50% 50%', w: 1400, h: 788, alt: 'The Wheel of Luxury Christmas Edition banner with Yasmine Hass' },
    need: 'A holiday edition with two wheels, one for each studio. Entries closed in December 2026. The free demo shows how it played.',
    role: 'Founder and builder',
    screens: [{ src: 'assets/wheel-christmas-gold.webp', w: 1400, h: 788, alt: 'A second Christmas Edition banner with a gold bow', note: 'A second banner from the same campaign' }],
    more: { slug: 'wheel-demo', label: 'See the free demo' } },

  { slug: 'i-brow-your-browz', title: 'I Brow Your Browz', category: 'Websites', status: 'Live', tab: 'IBYB', linkText: 'ibrowyourbrowz.com',
    summary: 'A dedicated home for my permanent makeup studio, from brows and lips to consultations.',
    cover: { src: 'assets/ibyb.webp', at: '0 30%', w: 1374, h: 868, alt: 'The I Brow Your Browz homepage' },
    need: 'Permanent makeup is a personal decision. This site had to show the artistry first, then explain each technique before anyone books.',
    role: 'Founder and builder',
    built: ['Separate pages for brows, lips and skin, each with its own techniques', 'The IBYB Method, my process in six stages', 'Care guidance for before and after an appointment', 'Consultations and booking that lead into BookAbby'],
    screens: [
      { src: 'assets/ibyb-phone.webp', w: 485, h: 820, alt: 'The I Brow Your Browz homepage on a phone', note: 'The homepage on a phone' },
      { src: 'assets/ibyb-brow.webp', w: 900, h: 521, alt: 'Close view of natural hair-stroke brows', note: 'The work itself: natural hair-stroke brows' }],
    link: { href: 'https://ibrowyourbrowz.com', label: 'Visit I Brow Your Browz' } },

  { slug: 'creative-hub', title: 'Creative Think AI · Creative Hub', category: 'Studio tools', status: 'In progress', tab: 'Creative Hub', ask: true,
    summary: 'A workspace for creative briefs, approvals and versioned brand guidelines.',
    need: 'One place for a creative project to move from brief to approval, with every version of the brand guidelines kept.',
    role: 'Founder and builder' },

  { slug: 'booking-concierge', title: 'ABBY Booking Concierge', category: 'Studio tools', status: 'In progress', tab: 'Concierge', ask: true,
    summary: 'A workspace for client inquiries, reply approvals and follow-up.',
    need: 'Every client inquiry gets reviewed, answered and followed up from one place, and replies wait for approval before they go out.',
    role: 'Founder and builder' },

  { slug: 'booking-assistant', title: 'ABBY Booking Assistant', category: 'Studio tools', status: 'In progress', tab: 'Assistant', ask: true,
    summary: 'An internal tool for client responses and booking follow-up.',
    need: 'The studio’s own helper for answering clients and following up on bookings. It is for internal use only.',
    role: 'Founder and builder' },

  { slug: 'business-plan', title: 'Creative Think AI · Business Plan', category: 'Studio tools', status: 'In progress', tab: 'Business Plan', ask: true,
    summary: 'An interactive business planning platform for an all-inclusive branding studio.',
    need: 'A business plan you can move through and work with, made for an all-inclusive branding studio.',
    role: 'Founder and builder' },

  { slug: 'living-work-of-art', title: 'Living Work of Art', category: 'Creative projects', status: 'Pending', tab: 'Living Art', ask: true,
    summary: 'A digital proposal for a one-time cultural performance in Detroit.',
    cover: { src: 'assets/living-work-of-art.webp', w: 1500, h: 845, alt: 'Living Work of Art poster: Yasmine Hass working on a brow inside a gold-framed glass case in a museum' },
    need: 'A proposed performance about the history of tattooing and its ties to art, beauty and identity. It is a proposal, and has not been staged or scheduled.',
    role: 'Artist and author' }
];
