export interface Testimonial {
  quote: string;
  author: string;
  rating: number;
  source?: 'Google';
}

// Verified 5-star Google Business Profile reviews for Dr. Allen Beck and the clinic.
// Note: Older reviews that specifically name the prior doctor are intentionally omitted
// so they are not misattributed. Add additional 5-star Google reviews that praise
// Dr. Allen Beck or the clinic/staff generally as they come in.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Dr. Allen Beck is great to work with! Very gentle and effective treatment for hip and back issues which pop up unexpectedly. I don't have a chronic condition or serious illness, but his office is always accommodating when I need to be seen and get an adjustment - often short notice. So happy he is conveniently located on W. Central Ave. in Toledo.",
    author: 'Cindy Amos',
    rating: 5,
    source: 'Google',
  },
];
