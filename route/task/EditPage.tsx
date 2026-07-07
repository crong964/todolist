"use client";
import { editTask } from "@/service/TaskService";
import Form from "next/form";
import { useActionState, useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { TaskType } from "@/interface/task";
import { FormatDateTimeLocal } from "@/ulti/FormatDate";
import { Button } from "@/components/ui/button";
import Label from "@/components/Label";
import { toast } from "react-toastify";
type EditPageProgs = {
  task: TaskType;
};
const EditPage = ({ task }: EditPageProgs) => {
  const [data, setData] = useState<{
    [key: string]: { value: string; error: boolean; message: string };
  }>({
    title: {
      value: task.title,
      error: false,
      message: "Chưa nhập tiêu đề hoặc tiêu đề  quá dài tối đa 200",
    },
    content: {
      value: task.content,
      error: false,
     
      message: "Chưa nhập nội dung hoặc nội dung  quá dài tối đa 200",
    },
    end_date: {
      value: task.end_date.toString(),
      error: false,
      message: "",
    },
    completed: {
      value: task.completed,
      error: false,
      message: "",
    },
  });
  const onChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { value, name } = e.target;
    setData({
      ...data,
      [name]: {
        value: value,
        error: false,
        message: data[name].message,
      },
    });
  };

  const [mess, editTaskformAction, isPending] = useActionState(editTask, null);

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
  const checkError = (e: React.SubmitEvent<HTMLFormElement>) => {
    let dataCheck = { ...data };
    let flag = 1;
    for (const key in data) {
      const element = data[key];
      if (element.value.length <= 0) {
        dataCheck[key].error = true;
        flag = 0;
      }
    }
    setData({ ...dataCheck });
    if (flag == 0) {
      e.preventDefault();
    }
  };

  return (
    <Form
      action={editTaskformAction}
      onSubmit={checkError}
      className="flex flex-col max-w-80 p-2.5 mx-auto gap-y-2.5"
    >
      <h1 className="text-2xl text-center mb-10 font-bold">
        Chỉnh sửa việc cần làm
      </h1>
      <input type="hidden" name="id" value={task.id} />
      <Label
        title="Tiêu đề"
        error={data.title.error}
        mess={data.title.message}
        name="title"
      >
        <input
          placeholder="Tiêu đề"
          className="border px-1 w-full py-2 "
          type="text"
          name="title"
          onChange={onChange}
          value={data.title.value}
        />
      </Label>
      <Label
        title="Nội dung"
        error={data.content.error}
        mess={data.content.message}
        name="content"
      >
        <textarea
          onChange={onChange}
          placeholder="nội dung"
          className="border px-1 w-full py-2 "
          name="content"
          rows={3}
          value={data.content.value}
        ></textarea>
      </Label>
      <Label
        title="Ngày cuối"
        error={data.end_date.error}
        mess={data.end_date.message}
        name="end_date"
      >
        <input
          onChange={onChange}
          className="border px-1 w-full py-2 "
          type="datetime-local"
          name="end_date"
          value={FormatDateTimeLocal(data.end_date.value.toString())}
        />
      </Label>

      <select
        name="completed"
        className="border px-1 w-full py-2 "
        value={data.completed.value}
        onChange={onChange}
        defaultValue={"0"}
      >
        <option value="1" className="capitalize">
          Hoàn thành
        </option>
        <option value="0" className="capitalize">
          Chưa hoàn thành
        </option>
      </select>
      <div>
        <Button type="submit">
          {isPending && <Spinner />}
          Chỉnh sửa
        </Button>
      </div>
    </Form>
  );
};

export default EditPage;
