import Link from "next/link";
import { getTasks } from "@/service/TaskService";
import TaskTable from "@/components/TaskTable";
import { Button } from "@/components/ui/button";

export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  let completed = (await searchParams)["completed"];
  let curPage = Number((await searchParams)["page"] || "1");
  let searchName = (await searchParams)["searchName"];
  let field = (await searchParams)["field"];
  let sort = ((await searchParams)["sort"] as any) || "asc";

  if (sort != "asc" && sort != "desc") {
    sort = "asc";
  }
  if (isNaN(curPage)) {
    curPage = 1;
  }
  let { tasks, tottalPage } = await getTasks({
    completed,
    curPage,
    searchName,
    field,
    sort,
  });
  return (
    <div>
      <Link href={"/add"}>
        <Button>thêm nhiệm vụ</Button>
      </Link>
      <div className="mt-10 flex justify-center">
        <TaskTable tasks={tasks} tottalPage={tottalPage} curPage={curPage} />
      </div>
    </div>
  );
}
