import { z } from "zod";

/* ---------- Auth ---------- */

export const signInSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name"),
    email: z.email("Enter a valid email address"),
    password: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don’t match",
  });

export const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address"),
});

/* ---------- Resume sections ---------- */

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v),
    "Enter a web address, like yourname.com"
  );

export const personalSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name"),
  title: z.string().trim(),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^[+()\d\s-]{6,20}$/.test(v), "Enter a valid phone number"),
  city: z.string().trim(),
  country: z.string().trim(),
  website: optionalUrl,
});

export const summarySchema = z.object({
  summary: z.string(),
});

const monthValue = z
  .string()
  .refine((v) => v === "" || /^\d{4}-\d{2}$/.test(v), "Pick a month");

export const jobSchema = z
  .object({
    id: z.string(),
    title: z.string().trim().min(1, "Enter a job title"),
    company: z.string().trim().min(1, "Enter the company"),
    startDate: monthValue.refine((v) => v !== "", "Pick a start date"),
    endDate: monthValue,
    current: z.boolean(),
    description: z.string(),
  })
  .superRefine((job, ctx) => {
    if (!job.current && !job.endDate) {
      ctx.addIssue({ code: "custom", path: ["endDate"], message: "Pick an end date" });
    }
    if (!job.current && job.endDate && job.startDate && job.endDate < job.startDate) {
      ctx.addIssue({ code: "custom", path: ["endDate"], message: "End date is before the start" });
    }
  });

export const experienceSchema = z.object({
  experience: z.array(jobSchema),
});

export const educationSchema = z.object({
  education: z.array(
    z.object({
      id: z.string(),
      degree: z.string().trim().min(1, "Enter the degree or certificate"),
      school: z.string().trim().min(1, "Enter the school"),
      startYear: z
        .string()
        .refine((v) => v === "" || /^\d{4}$/.test(v), "Use a 4-digit year"),
      endYear: z
        .string()
        .refine((v) => v === "" || /^\d{4}$/.test(v), "Use a 4-digit year"),
    })
  ),
});

export const skillsSchema = z.object({
  skills: z.array(z.object({ value: z.string().trim().min(1, "Enter a skill") })),
});

export const languagesSchema = z.object({
  languages: z.array(
    z.object({
      id: z.string(),
      name: z.string().trim().min(1, "Enter a language"),
      level: z.string().min(1, "Pick a level"),
    })
  ),
});

export const customSectionSchema = z.object({
  title: z.string().trim().min(1, "Give the section a name"),
  content: z.string(),
});

export const renameSchema = z.object({
  name: z.string().trim().min(1, "Give the resume a name").max(60, "Keep it under 60 characters"),
});

export const downloadSchema = z.object({
  fileName: z
    .string()
    .trim()
    .min(1, "Name the file")
    .regex(/^[^\\/:*?"<>|]+$/, "File names can’t contain \\ / : * ? \" < > |"),
  fileType: z.enum(["pdf", "word"]),
  paperSize: z.enum(["a4", "letter"]),
});
