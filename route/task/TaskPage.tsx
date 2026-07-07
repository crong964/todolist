import { TaskType } from "@/interface/task";
import Link from "next/link";
import React from "react";
type TaskPageProgs = {
  tasks: TaskType[];
};
const TaskPage = ({ tasks }: TaskPageProgs) => {
  return (
    <table className="table-auto">
      <thead>
        <tr>
          <td className="px-4 py-2 text-left">id</td>
          <td className="px-4 py-2 text-left">hoàn thành</td>
          <td className="px-4 py-2 text-left">nội dung</td>
          <td className="px-4 py-2 text-left">ngày hết hạn</td>
          <td className="px-4 py-2 text-left">thao tác</td>
        </tr>
      </thead>
      <tbody>
        {tasks.map((v) => {
          return (
            <tr>
              <td className="px-4 py-2">{v.id}</td>
              <td className="px-4 py-2">{v.completed}</td>
              <td className="px-4 py-2">{v.content}</td>
              <td className="px-4 py-2">{v.end_date.toDateString()}</td>
              <td className="px-4 py-2">
                <Link href={`/${v.id}`}>chỉnh sửa </Link>
                <Link href={`/xoa/${v.id}`}>Xóa </Link>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default TaskPage;
