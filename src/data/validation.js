import * as z from "zod";
import { categories, statuses } from "./reports";

export const loginSchema = z.object({
    email: z.email("Enter a valid email address."),
    password: z.string().min(6, "Use at least 6 characters for the password.")
});

export const reportSchema = z.object({
    name: z.string().trim().min(2, "Enter an item name with at least 2 characters."),
    status: z.enum(statuses, "Choose Lost or Found."),
    category: z.enum(categories, "Choose an item category."),
    description: z.string().trim().min(5, "Enter a short description of the item."),
    location: z.string().trim().min(2, "Enter where the item was lost or found."),
    contact: z.string().trim().refine(
        (value) => z.email().safeParse(value).success || /^(?=(?:\D*\d){7,15}\D*$)\+?[\d ().-]+$/.test(value),
        "Enter a valid contact email or phone number."
    )
});

export const savedReportsSchema = z.array(reportSchema.extend({
    id: z.string().min(1)
}));
