/**
 * Edit this single file to update all details on Nilanka's birthday invitation.
 * To replace photos, put your image files in /public/photos/ and update the
 * `src` paths below (works with .jpg, .jpeg, .png, .webp, or .svg).
 */

export const invitation = {
  // Core details
  eyebrow: 'First Birthday Invitation',
  name: 'Nilanka',
  subtitle: 'is turning one',
  ageNumber: '1',
  ageLabel: '1st Birthday',
  tagline:
    'Three hundred and sixty-five days of tiny giggles, gentle wonder, and endless love — come celebrate our little star’s very first milestone.',

  // Date & time (used for countdown & calendar links)
  // +05:30 is India Standard Time (IST)
  eventStartISO: '2027-01-03T18:00:00+05:30',
  eventEndISO: '2027-01-03T22:00:00+05:30',
  dateDisplay: 'Sunday, 3rd January 2027',
  shortDate: '3 Jan 2027',
  dayDisplay: 'Sunday',
  timeDisplay: '6:00 PM – 10:00 PM',
  timeNote: 'Cake cutting around 6:30 PM',

  // Venue
  venue: {
    name: 'Canali Riverside Restaurant',
    location: 'Kallampara',
    fullAddress: 'Canali Riverside Restaurant, Kallampara',
    mapsUrl: 'https://maps.app.goo.gl/9rWFvBtCi1QtmGUUA',
  },

  // Family
  family: [
    {
      label: 'Daughter of',
      names: 'Arjun & Abhirami',
    },
  ],
  bestCompliments: {
    label: 'Best compliments from',
    names: 'Aswin & Abhishek',
  },
  hostMessage:
    'With hearts full of gratitude and joy, our family warmly invites you to share an evening of laughter, cake, and blessings by the river.',

  // Closing & sharing
  closingNote: '',
  share: {
    title: 'Nilanka Turns One — 1st Birthday Invitation',
    text: 'Join us to celebrate Nilanka’s 1st birthday on Sunday, 3rd January 2027, 6:00 PM – 10:00 PM (cake cutting around 6:30 PM) at Canali Riverside Restaurant, Kallampara.',
  },

  // Theme music (auto-plays on load; if blocked by browser, starts on first tap!)
  // Replace public/music/theme.m4a with any .mp3/.m4a to change the song.
  music: {
    enabled: true,
    autoplay: true,
    label: 'Theme Music',
    audioUrl: './music/theme.m4a',
  },

  // Optional RSVP button (set enabled: true and fill in your link/number when ready)
  rsvp: {
    enabled: false,
    label: 'Confirm via WhatsApp',
    // Example WhatsApp URL: 'https://wa.me/919876543210?text=Hi%2C%20we%20would%20love%20to%20join%20Nilanka%27s%201st%20birthday!'
    // Example Google Form URL: 'https://forms.gle/your-form-id'
    url: '',
  },

  // Photo gallery (23 photos total)
  // Photo 01 is featured in the hero arch; Photos 02–23 appear chronologically in the gallery.
  // Clicking any photo opens a full-screen lightbox across all 23 photos.
  galleryHeading: 'Little Moments',
  gallerySubtitle: 'From tiny newborn days to turning one — tap any photo to view.',
  photos: [
    {
      src: './photos/photo-01.jpg',
      alt: 'Nilanka held up against a peach and lavender beach sunset',
      caption: 'Our Little Star',
      tag: 'Cover',
      aspect: 'portrait',
      focus: 'center 32%',
    },
    {
      src: './photos/photo-02.jpg',
      alt: 'Newborn Nilanka sleeping in a basket with lavender flowers and bunny',
      caption: 'First Hello',
      tag: '01',
      aspect: 'landscape',
      focus: 'center center',
    },
    {
      src: './photos/photo-03.jpg',
      alt: 'Nilanka sleeping with arms raised',
      caption: 'Sleepy Dreams',
      tag: '02',
      aspect: 'portrait',
      focus: 'center 25%',
    },
    {
      src: './photos/photo-04.jpg',
      alt: 'Nilanka resting in a soft white onesie',
      caption: 'Tiny Bundle',
      tag: '03',
      aspect: 'portrait',
      focus: 'center 30%',
    },
    {
      src: './photos/photo-05.jpg',
      alt: 'Nilanka lying on a patterned mat with family',
      caption: 'Cuddle Buddies',
      tag: '04',
      aspect: 'portrait',
      focus: 'center 35%',
    },
    {
      src: './photos/photo-06.jpg',
      alt: 'Newborn Nilanka wide awake in swaddle',
      caption: 'Bright Eyes',
      tag: '05',
      aspect: 'portrait',
      focus: 'center 26%',
    },
    {
      src: './photos/photo-07.jpg',
      alt: 'Nilanka glowing in warm sunlight',
      caption: 'Golden Glow',
      tag: '06',
      aspect: 'portrait',
      focus: 'center 22%',
    },
    {
      src: './photos/photo-08.jpg',
      alt: 'Nilanka sitting cozily in a colorful stroller',
      caption: 'Stroller Rides',
      tag: '07',
      aspect: 'portrait',
      focus: 'center 36%',
    },
    {
      src: './photos/photo-09.jpg',
      alt: 'Nilanka smiling sweetly in white outfit',
      caption: 'Sweetest Smile',
      tag: '08',
      aspect: 'portrait',
      focus: 'center 24%',
    },
    {
      src: './photos/photo-10.jpg',
      alt: 'Nilanka during tummy time on a play mat',
      caption: 'Curious Eyes',
      tag: '09',
      aspect: 'portrait',
      focus: 'center 30%',
    },
    {
      src: './photos/photo-11.jpg',
      alt: 'Nilanka celebrating 6 months in a blue dress with cake',
      caption: 'Halfway To One',
      tag: '10',
      aspect: 'portrait',
      focus: 'center 32%',
    },
    {
      src: './photos/photo-12.jpg',
      alt: 'Nilanka giving a cheeky little smirk',
      caption: 'Cheeky Smirk',
      tag: '11',
      aspect: 'portrait',
      focus: 'center 28%',
    },
    {
      src: './photos/photo-13.jpg',
      alt: 'Nilanka sticking her tongue out playfully at the beach',
      caption: 'Silly Mood',
      tag: '12',
      aspect: 'portrait',
      focus: 'center 28%',
    },
    {
      src: './photos/photo-14.jpg',
      alt: 'Nilanka sitting happily in polka dot dress and white shoes',
      caption: 'Ready To Explore',
      tag: '13',
      aspect: 'portrait',
      focus: 'center 28%',
    },
    {
      src: './photos/photo-15.jpg',
      alt: 'Nilanka in golden hour light wearing white ruffled top',
      caption: 'Little Sunbeam',
      tag: '14',
      aspect: 'portrait',
      focus: 'center 28%',
    },
    {
      src: './photos/photo-16.jpg',
      alt: 'Nilanka sitting on a wooden chair in peach outfit',
      caption: 'Chair Boss',
      tag: '15',
      aspect: 'portrait',
      focus: 'center 32%',
    },
    {
      src: './photos/photo-17.jpg',
      alt: 'Nilanka in pink dress by the serene water',
      caption: 'By The Water',
      tag: '16',
      aspect: 'portrait',
      focus: 'center 30%',
    },
    {
      src: './photos/photo-18.jpg',
      alt: 'Nilanka wearing traditional yellow and white outfit on steps',
      caption: 'Little Sunshine',
      tag: '17',
      aspect: 'square',
      focus: 'center 24%',
    },
    {
      src: './photos/photo-19.jpg',
      alt: 'Nilanka smiling brightly in white dress and pink bow vest',
      caption: 'Pure Joy',
      tag: '18',
      aspect: 'portrait',
      focus: 'center 26%',
    },
    {
      src: './photos/photo-20.jpg',
      alt: 'Nilanka getting a warm hug on the sofa',
      caption: 'Warm Hugs',
      tag: '19',
      aspect: 'portrait',
      focus: 'center 30%',
    },
    {
      src: './photos/photo-21.jpg',
      alt: 'Sweet kiss on the cheek for Nilanka',
      caption: 'Sweet Kisses',
      tag: '20',
      aspect: 'portrait',
      focus: 'center 22%',
    },
    {
      src: './photos/photo-22.jpg',
      alt: 'Nilanka posing together with family by the window',
      caption: 'Favorite Crew',
      tag: '21',
      aspect: 'portrait',
      focus: 'center 24%',
    },
    {
      src: './photos/photo-23.jpg',
      alt: 'Nilanka playing happily with a colorful toy on a wooden bench',
      caption: 'Playtime Fun',
      tag: '22',
      aspect: 'portrait',
      focus: 'center 30%',
    },
  ],
};
