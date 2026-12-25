/**
 * Sample content shown faded on the resume sheet wherever the user
 * hasn't filled a section yet. It never appears in a download.
 */
export const SAMPLE_DATA = {
  personal: {
    fullName: "Ayesha Rahman",
    title: "Senior Product Designer",
    email: "ayesha.rahman@example.com",
    phone: "+92 300 555 0142",
    city: "Lahore",
    country: "Pakistan",
    website: "ayesharahman.example",
  },
  summary:
    "<p>Product designer with eight years of experience in health and education software. I work closely with the people who use a product, then turn what I learn into interfaces that need less explaining.</p>",
  experience: [
    {
      id: "sample-1",
      title: "Senior Product Designer",
      company: "Northbeam Health",
      startDate: "2023-03",
      endDate: "",
      current: true,
      description:
        "<ul><li><p>Redesigned appointment booking, cutting the average time to book from six minutes to two.</p></li><li><p>Set up monthly research sessions with clinic staff across four cities.</p></li><li><p>Lead a team of three designers and run the weekly design review.</p></li></ul>",
    },
    {
      id: "sample-2",
      title: "Product Designer",
      company: "Kitab Learning",
      startDate: "2020-06",
      endDate: "2023-02",
      current: false,
      description:
        "<ul><li><p>Designed the offline reading mode now used by 40,000 students each month.</p></li><li><p>Built the component library shared by the web and Android teams.</p></li></ul>",
    },
    {
      id: "sample-3",
      title: "UI Designer",
      company: "Studio Taar",
      startDate: "2018-08",
      endDate: "2020-05",
      current: false,
      description:
        "<ul><li><p>Delivered websites and apps for 14 clients in retail, travel and publishing.</p></li><li><p>Introduced accessibility checks to the studio’s handover process.</p></li></ul>",
    },
  ],
  education: [
    {
      id: "sample-e1",
      level: "Bachelor’s degree",
      degree: "BSc Visual Communication Design",
      school: "Ravi College of Arts",
      startYear: "2014",
      endYear: "2018",
      gradeType: "gpa",
      gpa: "3.6",
      totalGpa: "4.0",
    },
    {
      id: "sample-e2",
      level: "Professional certificate",
      degree: "Certificate in Interaction Design",
      school: "Open Design School",
      startYear: "",
      endYear: "2019",
      gradeType: "",
      gpa: "",
      totalGpa: "",
    },
  ],
  skills: [
    "Interaction design",
    "User research",
    "Prototyping",
    "Design systems",
    "Accessibility",
    "Workshop facilitation",
  ],
  languages: [
    { id: "sample-l1", name: "Urdu", level: "Native" },
    { id: "sample-l2", name: "English", level: "Fluent" },
    { id: "sample-l3", name: "Punjabi", level: "Conversational" },
  ],
  custom: [],
};

export function emptyResumeData() {
  return {
    personal: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      city: "",
      country: "",
      website: "",
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    languages: [],
    custom: [],
  };
}
