"use server";
import prisma from "@/lib/prisma";
import { taskSchema } from "@/lib/validation";
import { revalidatePath } from "next/cache";
import { fromZodError } from "zod-validation-error";

interface IGetTasks {
  curPage?: number;
  searchName?: string;
  field?: string;
  sort?: "asc" | "desc";
  completed?: string;
}

export const getTasks = async (params: IGetTasks) => {
  let {
    completed = "",
    curPage = 1,
    field = "id",
    searchName = "",
    sort = "asc",
  } = params;

  let items = 10;
  let filter = {
    orderBy: {
      [field]: sort,
    },
    where: {
      completed: {
        contains: completed,
      },
      title: {
        contains: searchName,
      },
    },
  };

  let count = await prisma.task.count(filter);

  let tasks = await prisma.task.findMany({
    ...filter,
    skip: items * (curPage - 1),
    take: items,
  });
  return {
    tasks,
    tottalPage: Math.ceil(count / items),
  };
};

export const getTaskById = async (id: string) => {
  let idn = Number(id);
  let task = await prisma.task.findFirst({
    where: {
      id: idn,
    },
  });

  return {
    data: task,
  };
};

export const addTask = async (currentState: any, formData: FormData) => {
  const data = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    end_date: new Date(formData.get("end_date") as string),
    completed: "0",
  };
  let check = taskSchema.safeParse(data);
  if (!check.success) {
    const validationError = fromZodError(check.error);
    return {
      t: Date.now(),
      error: true,
      mess: validationError.message,
    };
  }

  let task = null;
  try {
    task = await prisma.task.create({
      data,
    });
  } catch (error) {}

  revalidatePath("/");
  return {
    t: Date.now(),
    error: task == null,
    mess: task == null ? "Thêm thất bại" : "Thêm thành công",
  };
};

export const editTask = async (currentState: any, formData: FormData) => {
  const id = Number(formData.get("id"));

  let task = await prisma.task.findFirst({
    where: { id: id },
  });
  if (task == null) {
    return {
      t: Date.now(),
      error: true,
      mess: "Không có task này",
    };
  }

  const data = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    end_date: new Date(formData.get("end_date") as string),
    completed: formData.get("completed") as string,
  };

  let check = taskSchema.safeParse(data);
  if (!check.success) {
    const validationError = fromZodError(check.error);
    return {
      t: Date.now(),
      error: true,
      mess: validationError.message,
    };
  }

  task = null;
  try {
    task = await prisma.task.update({
      data: data,
      where: { id },
    });
  } catch (error) {
    console.log(error);
  }

  revalidatePath("/");
  return {
    t: Date.now(),
    error: task == null,
    mess: task == null ? "Chỉnh sửa thất bại" : "Chỉnh sửa thành công",
  };
};

export const completedTask = async (currentState: any, formData: FormData) => {
  const id = Number(formData.get("id"));
  const completed = formData.get("completed") as string;
  let task = await prisma.task.findFirst({
    where: { id: id },
  });
  if (task == null) {
    return {
      t: Date.now(),
      error: true,
      mess: "Không có task này",
    };
  }

  task = null;
  try {
    task = await prisma.task.update({
      data: { completed },
      where: { id },
    });
  } catch (error) {}

  revalidatePath("/");
  return {
    t: Date.now(),
    error: task == null,
    mess: task == null ? "Cập nhật thất bại" : "Cập nhật thành công",
  };
};

export const deleteTask = async (currentState: any, formData: FormData) => {
  const id = Number(formData.get("id"));

  let task = await prisma.task.findFirst({
    where: { id: id },
  });
  if (task == null) {
    return {
      t: Date.now(),
      error: true,
      mess: "Không có task này",
    };
  }

  task = null;
  try {
    task = await prisma.task.delete({
      where: { id },
    });
  } catch (error) {}

  revalidatePath("/");
  return {
    t: Date.now(),
    error: task == null,
    mess: task == null ? "Xóa thất bại" : "Xóa thành công",
  };
};
