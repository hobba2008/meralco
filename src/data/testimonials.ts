export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  organisation: string;
  courseSlug?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "One of the most practical and well-structured training programmes I have attended. The facilitator brought real-world experience to every session, and the group discussions were genuinely insightful. I left with tools I could apply immediately.",
    name: "Khalid Al-Rashidi",
    title: "Head of Operations",
    organisation: "Gulf Energy Holdings",
    courseSlug: "strategic-leadership",
  },
  {
    id: "t2",
    quote: "Meralco's PMP preparation course was outstanding. The content was perfectly aligned to the current exam format, and the mock examinations gave me the confidence I needed. I passed first time.",
    name: "Priya Nair",
    title: "Senior Project Manager",
    organisation: "TechServ International",
    courseSlug: "pmp-exam-preparation",
  },
  {
    id: "t3",
    quote: "Attending the Procurement Strategy programme in Dubai was an excellent investment. The trainer's depth of knowledge and the case studies from the region made every topic directly relevant to our business context.",
    name: "Ahmed Al-Mansouri",
    title: "Procurement Director",
    organisation: "Al Fardan Group",
    courseSlug: "procurement-strategy-management",
  },
  {
    id: "t4",
    quote: "I have attended numerous management training courses over the years, but this was among the best. The London venue was superb and the quality of the other delegates added enormously to the learning experience.",
    name: "Sarah Mitchell",
    title: "Regional Director",
    organisation: "Meridian Consulting Group",
    courseSlug: "management-skills-new-managers",
  },
  {
    id: "t5",
    quote: "The Finance for Non-Finance Managers course completely changed how I approach budget decisions. I now feel genuinely confident sitting alongside our CFO in financial planning meetings.",
    name: "Omar Hassan",
    title: "Engineering Manager",
    organisation: "PetroLink Services",
    courseSlug: "finance-for-non-finance-managers",
  },
  {
    id: "t6",
    quote: "Excellent course, excellent trainer, excellent organisation. Everything from the initial enquiry to the certificate presentation was handled professionally. We will certainly be sending more of our team to Meralco.",
    name: "Fatma Yılmaz",
    title: "HR Business Partner",
    organisation: "Bosphorus Capital",
    courseSlug: "strategic-hr-management",
  },
];
