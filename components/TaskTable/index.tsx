"use client";
import { TaskType } from "@/interface/task";
import Link from "next/link";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Form from "next/form";
import TaskItem from "../TaskItem";
import useUrl from "@/hooks/use-url";
import Pagnination from "../Pagnination";
import Sort from "../Sort";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "../ui/button";

const items = [
  { label: "Tất cả", value: "" },
  { label: "Hoàn thành", value: "1" },
  { label: "Chưa hoàn thành", value: "0" },
];
const sortItems = [
  {
    ascLabel: "Id tăng dần ",
    descLabel: "Id giảm dần",
    field: "id",
    fieldLabel: "id",
  },
  {
    ascLabel: "Hạn gần nhất",
    descLabel: "Hạn xa nhất",
    field: "end_date",
    fieldLabel: "Ngày hết hạn",
  },
  {
    ascLabel: "Ngày tạo mới nhất ",
    descLabel: "Ngày tạo muộn nhất",
    field: "create_date",
    fieldLabel: "Ngày tạo",
  },
];
type TaskTableProgs = {
  tasks: TaskType[];
  tottalPage: number;
  curPage: number;
};
const TashTable = ({ tasks, curPage, tottalPage }: TaskTableProgs) => {
  const {
    data: { url },
  } = useUrl();
  const searchParams = useSearchParams();

  let field = searchParams.get("field") || "id";
  let sort = (searchParams.get("sort") as any) || "asc";

  return (
    <div>
      <div className="mb-10">
        <Form action={"/"} className="flex gap-x-1.5">
          <input
            placeholder="Tìm kiếm title"
            className="border px-1 w-full py-2 "
            type="text"
            name="searchName"
          />
          <Button type="submit" className={"mt-1.5"}>
            tìm kiếm
          </Button>
        </Form>
      </div>
      <div className="flex justify-end gap-x-3 mb-4">
        <Select items={items}>
          <Tooltip>
            <TooltipTrigger
              delay={200}
              render={
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả" />
                </SelectTrigger>
              }
            />
            <TooltipContent>
              <p>Trạng thái công việc</p>
            </TooltipContent>
          </Tooltip>

          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {items.map((item) => {
                if (item.value == "") {
                  return (
                    <Link href={"/"}>
                      <SelectItem key={item.label} value={item.value}>
                        {item.label}
                      </SelectItem>
                    </Link>
                  );
                }
                return (
                  <Link href={"/?completed=" + item.value}>
                    <SelectItem key={item.label} value={item.value}>
                      {item.label}
                    </SelectItem>
                  </Link>
                );
              })}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Sort
          onChange={() => {}}
          selected={{
            field: field,
            sort: sort,
          }}
          values={sortItems}
        />
      </div>
      {tasks.length > 0 && (
        <>
          <table className="table-auto border">
            <thead>
              <tr>
                <th className="px-4 py-2">id</th>
                <th className="px-4 py-2">tiêu đề</th>
                <th className="px-4 py-2">nội dung</th>
                <th className="px-4 py-2">hoàn thành</th>
                <th className="px-4 py-2">ngày kết thúc</th>
                <th className="px-4 py-2">ngày tạo</th>
                <th className="px-4 py-2">thao tác</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => {
                return <TaskItem key={task.id} task={task} />;
              })}
            </tbody>
          </table>
        </>
      )}
      {tasks.length == 0 && (
        <div className="w-150 h-80 border flex flex-col items-center justify-center">
          <h1 className="mb-1.5 text-3xl font-semibold">Chưa có task nào</h1>
          <Link href={"/add"}>
            <Button>thêm nhiệm vụ</Button>
          </Link>
        </div>
      )}
      <Pagnination
        curPage={curPage}
        totalPage={tottalPage}
        url={`${url}${field}=${sort}&`}
      />
    </div>
  );
};

export default TashTable;
