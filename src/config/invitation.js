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

  // Photo gallery (42 unique photos total)
  // Photo 01 is featured in the hero arch; Photos 02–42 appear chronologically in the gallery.
  // Clicking any photo opens a full-screen lightbox across all 42 photos.
  galleryHeading: 'Little Moments',
  gallerySubtitle: 'From tiny newborn days to turning one — tap any photo to view.',
  photos: [
    { src: './photos/photo-01.jpg', alt: 'Nilanka wearing white and gold kasavu mundu with jasmine flower garland', caption: 'Our Little Star', aspect: 'portrait', focus: 'center 14%' },
    { src: './photos/photo-02.jpg', alt: 'Newborn Nilanka wrapped in a white hospital swaddle', caption: 'First Hello', aspect: 'square', focus: 'center center' },
    { src: './photos/photo-03.jpg', alt: 'Newborn Nilanka sleeping peacefully with arms raised', caption: 'Sleepy Dreams', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-04.jpg', alt: 'Nilanka cozy in a hooded onesie inside a dotted nest', caption: 'Tiny Bundle', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-05.jpg', alt: 'Newborn Nilanka sleeping in a basket with lavender orchids and plush bunny', caption: 'Lavender Dreams', aspect: 'landscape', focus: 'center center' },
    { src: './photos/photo-06.jpg', alt: 'Newborn Nilanka sleeping in a bamboo rocker with pink blossoms and teddy bear', caption: 'Sweetest Slumber', aspect: 'landscape', focus: 'center center' },
    { src: './photos/photo-07.jpg', alt: 'Silhouette of Arjun and Abhirami holding newborn Nilanka', caption: 'Born Into Love', aspect: 'portrait', focus: 'center 40%' },
    { src: './photos/photo-08.jpg', alt: 'Arjun and Abhirami holding sleeping Nilanka in traditional attire', caption: 'Blessed Together', aspect: 'portrait', focus: 'center 42%' },
    { src: './photos/photo-09.jpg', alt: 'Nilanka looking gently in soft morning sunlight', caption: 'Morning Light', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-10.jpg', alt: 'Nilanka sitting cozily in a colorful striped stroller', caption: 'Stroller Rides', aspect: 'portrait', focus: 'center 34%' },
    { src: './photos/photo-11.jpg', alt: 'Nilanka smiling in a pastel green bear dress', caption: 'Giggle Time', aspect: 'portrait', focus: 'center 52%' },
    { src: './photos/photo-12.jpg', alt: 'Nilanka in a rainbow romper with matching bow and booties', caption: 'Rainbow Joy', aspect: 'portrait', focus: 'center 30%' },
    { src: './photos/photo-13.jpg', alt: 'Nilanka beaming warmly in a blush pink dress', caption: 'Pure Joy', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-14.jpg', alt: 'Nilanka smiling sweetly while held in arms', caption: 'Sweet Profile', aspect: 'portrait', focus: 'center 48%' },
    { src: './photos/photo-15.jpg', alt: 'Nilanka during tummy time on a colorful mat', caption: 'Tummy Time', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-16.jpg', alt: 'Nilanka in golden light wearing a white turtle-print romper', caption: 'Golden Glow', aspect: 'portrait', focus: 'center 26%' },
    { src: './photos/photo-17.jpg', alt: 'Nilanka in peacock-feather kasavu frock with Lord Krishna for Vishu', caption: 'First Vishu', aspect: 'portrait', focus: 'center 45%' },
    { src: './photos/photo-18.jpg', alt: 'Nilanka celebrating five months on a pink growth mat', caption: 'Five Months Loved', aspect: 'portrait', focus: 'center 34%' },
    { src: './photos/photo-19.jpg', alt: 'Nilanka celebrating six months in a blue dress beside a watermelon cake', caption: 'Halfway To One', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-20.jpg', alt: 'Nilanka giving a cheeky little smirk', caption: 'Cheeky Smirk', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-21.jpg', alt: 'Nilanka holding the Indian flag in a white tulle dress', caption: 'Little Patriot', aspect: 'portrait', focus: 'center 26%' },
    { src: './photos/photo-22.jpg', alt: 'Close-up of Nilanka looking curiously at the camera', caption: 'Bright Eyes', aspect: 'portrait', focus: 'center 38%' },
    { src: './photos/photo-23.jpg', alt: 'Nilanka sticking her tongue out playfully at the beach', caption: 'Silly Mood', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-24.jpg', alt: 'Nilanka held up against a peach and lavender beach sunset', caption: 'Sunset Girl', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-25.jpg', alt: 'Nilanka relaxing on a beach towel under the evening sky', caption: 'Beach Starlight', aspect: 'portrait', focus: 'center 38%' },
    { src: './photos/photo-26.jpg', alt: 'Nilanka in a pink dress by the serene water', caption: 'By The Water', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-27.jpg', alt: 'Nilanka in golden hour light wearing a white ruffled top', caption: 'Little Sunbeam', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-28.jpg', alt: 'Nilanka beside an Onam pookkalam and brass lamp in traditional attire', caption: 'Onam Memories', aspect: 'portrait', focus: 'center 38%' },
    { src: './photos/photo-29.jpg', alt: 'Nilanka sitting in traditional orange and peacock kasavu with Krishna', caption: 'Vishu Blessings', aspect: 'portrait', focus: 'center 32%' },
    { src: './photos/photo-30.jpg', alt: 'Nilanka in traditional yellow and white beside a brass lamp', caption: 'Temple Mornings', aspect: 'portrait', focus: 'center 50%' },
    { src: './photos/photo-31.jpg', alt: 'Nilanka wearing yellow and white kasavu on steps', caption: 'Little Sunshine', aspect: 'square', focus: 'center 24%' },
    { src: './photos/photo-32.jpg', alt: 'Nilanka sitting happily in a polka dot dress and white shoes', caption: 'Ready To Explore', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-33.jpg', alt: 'Nilanka sitting on a wooden chair in a peach outfit', caption: 'Chair Boss', aspect: 'portrait', focus: 'center 34%' },
    { src: './photos/photo-34.jpg', alt: 'Nilanka wearing lavender overalls on a sofa', caption: 'Lavender Days', aspect: 'portrait', focus: 'center 30%' },
    { src: './photos/photo-35.jpg', alt: 'Nilanka sitting in a white dress against lush greenery', caption: 'Garden Stroll', aspect: 'portrait', focus: 'center 36%' },
    { src: './photos/photo-36.jpg', alt: 'Nilanka held up over blooming yellow flowers in a green dress', caption: 'Golden Fields', aspect: 'portrait', focus: 'center 30%' },
    { src: './photos/photo-37.jpg', alt: 'Nilanka wearing a sunhat and pink heart sunglasses', caption: 'Sunhat Chic', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-38.jpg', alt: 'Nilanka wearing denim overalls and pink sunglasses by the window', caption: 'Cool Shades', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-39.jpg', alt: 'Nilanka smiling brightly in a white dress and pink bow vest', caption: 'Sweetest Smile', aspect: 'portrait', focus: 'center 26%' },
    { src: './photos/photo-40.jpg', alt: 'Nilanka playing with colorful balls and a teddy bear', caption: 'Playtime Balls', aspect: 'portrait', focus: 'center 28%' },
    { src: './photos/photo-41.jpg', alt: 'Nilanka playing happily with a colorful toy on a wooden bench', caption: 'Little Explorer', aspect: 'portrait', focus: 'center 30%' },
    { src: './photos/photo-42.jpg', alt: 'Nilanka holding ornaments beside a glowing Christmas tree', caption: 'Christmas Magic', aspect: 'portrait', focus: 'center 32%' },
  ],
};
