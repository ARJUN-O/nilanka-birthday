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

  // Photo gallery (15 photos total)
  // Photo 01 is featured in the hero arch; Photos 02–15 appear chronologically in the gallery.
  // Clicking any photo opens a full-screen lightbox across all 15 photos.
  galleryHeading: 'Little Moments',
  gallerySubtitle: 'From tiny newborn days to turning one — tap any photo to view.',
  photos: [
    {
      src: './photos/photo-01.jpg',
      alt: 'Nilanka smiling warmly in a blush pink dress',
      caption: 'Our Little Star',
      aspect: 'portrait',
      focus: 'center 32%',
    },
    {
      src: './photos/photo-02.jpg',
      alt: 'Newborn Nilanka wrapped in a white swaddle',
      caption: 'First Hello',
      aspect: 'square',
      focus: 'center center',
    },
    {
      src: './photos/photo-03.jpg',
      alt: 'Newborn Nilanka sleeping peacefully with arms raised',
      caption: 'Sleepy Dreams',
      aspect: 'portrait',
      focus: 'center 32%',
    },
    {
      src: './photos/photo-04.jpg',
      alt: 'Nilanka cozy in a hooded onesie inside a dotted nest',
      caption: 'Tiny Bundle',
      aspect: 'portrait',
      focus: 'center 32%',
    },
    {
      src: './photos/photo-05.jpg',
      alt: 'Newborn Nilanka sleeping in a bamboo rocker with pink blossoms and teddy bear',
      caption: 'Sweetest Slumber',
      aspect: 'landscape',
      focus: 'center center',
    },
    {
      src: './photos/photo-06.jpg',
      alt: 'Arjun and Abhirami holding sleeping Nilanka in traditional attire',
      caption: 'Blessed Together',
      aspect: 'portrait',
      focus: 'center 42%',
    },
    {
      src: './photos/photo-07.jpg',
      alt: 'Nilanka smiling in a white tulle dress with pink tulips',
      caption: 'Little Princess',
      aspect: 'portrait',
      focus: 'center 28%',
    },
    {
      src: './photos/photo-08.jpg',
      alt: 'Nilanka grinning brightly in a pink plaid dress',
      caption: 'Bright Smile',
      aspect: 'portrait',
      focus: 'center 45%',
    },
    {
      src: './photos/photo-09.jpg',
      alt: 'Nilanka in a rainbow romper with matching bow headband and booties',
      caption: 'Rainbow Joy',
      aspect: 'portrait',
      focus: 'center 30%',
    },
    {
      src: './photos/photo-10.jpg',
      alt: 'Nilanka dressed in peacock-feather kasavu frock with Lord Krishna for Vishu',
      caption: 'Vishu Blessings',
      aspect: 'portrait',
      focus: 'center 45%',
    },
    {
      src: './photos/photo-11.jpg',
      alt: 'Nilanka laughing in a pastel green bear dress',
      caption: 'Giggle Time',
      aspect: 'portrait',
      focus: 'center 52%',
    },
    {
      src: './photos/photo-12.jpg',
      alt: 'Nilanka wearing white and gold kasavu mundu with jasmine flower garland',
      caption: 'Little Angel',
      aspect: 'portrait',
      focus: 'center 22%',
    },
    {
      src: './photos/photo-13.jpg',
      alt: 'Nilanka glowing in warm sunlight wearing a white turtle-print romper',
      caption: 'Golden Glow',
      aspect: 'portrait',
      focus: 'center 28%',
    },
    {
      src: './photos/photo-14.jpg',
      alt: 'Nilanka celebrating five months on a pink growth mat',
      caption: 'Five Months Loved',
      aspect: 'portrait',
      focus: 'center 34%',
    },
    {
      src: './photos/photo-15.jpg',
      alt: 'Nilanka celebrating six months in a blue dress beside a watermelon cake',
      caption: 'Halfway To One',
      aspect: 'portrait',
      focus: 'center 32%',
    },
  ],
};
