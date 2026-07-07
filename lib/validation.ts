import * as z from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Tiêu đề không được để trống")
    .max(200, "Tiêu đề quá dài"),
  content: z
    .string()
    .trim()
    .min(1, "Nội dung không được để trống")
    .max(200, "Nội dung quá dài"),
  end_date: z.coerce.date(),
  completed: z.enum(["0", "1"], { error: "Sai giá trị nên là 0 hoặc 1" }),
});
export type TaskInput = z.infer<typeof taskSchema>;
