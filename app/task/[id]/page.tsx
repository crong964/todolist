import EditPage from "@/route/task/EditPage";
import { getTaskById } from "@/service/TaskService";
import { redirect } from "next/navigation";
import React from "react";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;

  const { data: task } = await getTaskById(id);
  if (task == null) {
    redirect("/");
  }
  
  return <EditPage task={task} />;
};

export default Page;
