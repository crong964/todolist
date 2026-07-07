"use client";
import { TaskType } from "@/interface/task";
import React, { useActionState, useEffect, useState } from "react";
import TaskStatus from "../TaskStatus";
import Link from "next/link";
import { Pen, RotateCcw, SquareCheckBig, Trash2 } from "lucide-react";
import { completedTask, deleteTask } from "@/service/TaskService";
import Form from "next/form";
import { Button } from "../ui/button";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormatDateTime } from "@/ulti/FormatDate";
import DeadlineBadge from "../DeadlineBadge";

type TaskItemProgs = {
  task: TaskType;
};
const Index = ({
  task: { completed, content, end_date, id, title, create_date },
}: TaskItemProgs) => {
  const [open, setOpen] = useState(false);
  const [mess, completedTaskformAction, isPending] = useActionState(
    completedTask,
    null,
  );
  const [mess2, deleteTaskformAction, isPendingDelete] = useActionState(
    deleteTask,
    null,
  );
  useEffect(() => {
    if (mess == null) {
      return;
    }

    if (mess.error) {
      toast.error(mess.mess);
      return;
    }
    toast.success(mess.mess);

    return () => {};
  }, [mess]);

  useEffect(() => {
    if (mess2 == null) {
      return;
    }

    if (mess2.error) {
      toast.error(mess2.mess);
      return;
    }
    toast.success(mess2.mess);
    setOpen(false);
    return () => {};
  }, [mess2]);
  return (
    <tr>
      <td className="px-4 py-2">{id}</td>
      <td className="px-4 py-2">{title}</td>
      <td className="px-4 py-2">{content}</td>
      <td className="px-4 py-2">
        <TaskStatus completed={completed} />
      </td>
      <td className="px-4 py-2">
        <div className="flex flex-col gap-y-2.5">
          {FormatDateTime(end_date)}
          {completed == "0" && (
            <div>
              <DeadlineBadge deadline={end_date} />
            </div>
          )}
        </div>
      </td>
      <td className="px-4 py-2">{FormatDateTime(create_date)}</td>
      <td className="px-4 py-2">
        <div className="flex gap-x-3">
          <Link href={"/task/" + id}>
            <Button variant={"outline"}>
              <Pen></Pen>
            </Button>
          </Link>
          {completed == "0" ? (
            <Form action={completedTaskformAction}>
              <input type="hidden" name="id" value={id} />
              <input type="hidden" name="completed" value={"1"} />
              <Button type="submit" variant={"default"}>
                <SquareCheckBig />
              </Button>
            </Form>
          ) : (
            <Form action={completedTaskformAction}>
              <input type="hidden" name="id" value={id} />
              <input type="hidden" name="completed" value={"0"} />
              <Button type="submit" variant={"secondary"}>
                <RotateCcw></RotateCcw>
              </Button>
            </Form>
          )}

          <Dialog open={open}>
            <DialogTrigger
              render={
                <Button
                  onClick={() => {
                    setOpen(true);
                  }}
                  variant={"destructive"}
                >
                  <Trash2 />
                </Button>
              }
            ></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Bạn có muốn thực hiện?</DialogTitle>
                <DialogDescription>
                  Việc xóa này sẽ không thể trở lại được
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="sm:justify-start">
                <Form action={deleteTaskformAction}>
                  <input type="hidden" name="id" value={id} />
                  <Button type="submit" variant={"destructive"}>
                    Xóa
                  </Button>
                </Form>
                <DialogClose
                  render={
                    <Button onClick={() => setOpen(false)} type="button">
                      Đóng
                    </Button>
                  }
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </td>
    </tr>
  );
};

export default Index;
