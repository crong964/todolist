import Link from "next/link";
import { ReactNode } from "react";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type tPaninationProps = {
  curPage: number;
  totalPage: number;
  url: string;
};
const Index = ({ curPage, totalPage, url }: tPaninationProps) => {
  let pagesLeft: ReactNode[] = [];
  let margin = 5;
  for (let i = curPage - 1; i > 0 && i > curPage - margin; i--) {
    pagesLeft.push(<PageNode index={i} url={url} />);
  }
  let pagesRight: ReactNode[] = [];
  for (
    let i = curPage + 1;
    i <= totalPage &&
    i < Math.min(margin * 2 - pagesLeft.length, margin) + curPage;
    i++
  ) {
    pagesRight.push(<PageNode index={i} url={url} />);
  }
  if (totalPage > 0) {
    return (
      <div className="flex gap-x-2.5 py-10 justify-center">
        {curPage > 1 && (
          <Link href={`${url}page=${curPage - 1}`}>
            <Button className="cursor-pointer " variant={"secondary"}>
              <ChevronLeft />
            </Button>
          </Link>
        )}
        {pagesLeft.reverse()}
        <Link href={""}>
          <Button variant={"default"}>{curPage}</Button>
        </Link>
        {pagesRight}

        {curPage < totalPage && (
          <Link href={`${url}page=${curPage + 1}`}>
            <Button className="cursor-pointer " variant={"secondary"}>
              <ChevronRight />
            </Button>
          </Link>
        )}
      </div>
    );
  }
  return <></>;
};

const PageNode = ({ index, url }: { index: number; url: string }) => {
  return (
    <Link href={`${url}page=${index}`}>
      <Button className="cursor-pointer " variant={"secondary"}>
        {index}
      </Button>
    </Link>
  );
};
export default Index;
