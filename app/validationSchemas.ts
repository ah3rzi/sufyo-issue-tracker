import { z } from "zod";

export const IssueSchema = z.object({
    title: z.string().min(1, "the title is required!").max(255),
    description: z.string().min(1, "the description is required!")
});


export const patchIssueSchema = z.object({
    title: z.string()
    .min(1, "the title is required!")
    .max(255)
    .optional(),
    description: z.string()
    .min(1, "the description is required!")
    .max(65535)
    .optional(),
    assignedToUserId : z.string()
    .min(1, "The Assign Is Required")
    .max(255)
    .optional()
});
