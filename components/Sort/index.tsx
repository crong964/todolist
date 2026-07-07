"use client";
import {
  ArrowDownNarrowWide,
  ArrowDownUp,
  ArrowUpNarrowWide,
  Circle,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../ui/popover";
import { useEffect, useState } from "react";
import Link from "next/link";
import useUrl from "@/hooks/use-url";

type tSortValue = {
  fieldLabel: string;
  field: string;
  ascLabel: string;
  descLabel: string;
};
type tSortValueSelected = {
  field: string;
  sort: "asc" | "desc";
};
type tSort = {
  values: tSortValue[];
  onChange(v: tSortValueSelected): void;
  selected: tSortValueSelected;
};

const Index = ({ onChange, values, selected }: tSort) => {
  const [selectedInput, setSelected] = useState(selected);

  const {
    data: { url },
  } = useUrl();
  useEffect(() => {
    onChange(selectedInput);
    return () => {};
  }, [selectedInput]);
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button type="button" variant="default" className="w-max">
            <ArrowDownUp color="white" />
          </Button>
        }
      ></PopoverTrigger>
      <PopoverContent align="end" className="max-w-100">
        <PopoverHeader>
          <PopoverTitle>Sắp sếp</PopoverTitle>
        </PopoverHeader>
        <div className="text-[14px] font-medium">
          {values.map((value) => {
            return (
              <Button
                type="button"
                variant={"ghost"}
                onClick={() => {
                  setSelected({ sort: "asc", field: value.field });
                }}
                className="w-full"
              >
                {selectedInput.field == value.field ? (
                  <Circle fill="#162CD9" />
                ) : (
                  <Circle />
                )}
                <p className="flex-1 text-left">{value.fieldLabel}</p>
              </Button>
            );
          })}
          <div className="border-t-2 border-blue-950 ">
            {values
              .filter((value) => {
                return value.field == selectedInput.field;
              })
              .map((v) => {
                return (
                  <div>
                    <Link href={`${url}field=${selectedInput.field}&sort=asc`}>
                      <Button
                        onClick={() => {
                          setSelected({
                            ...selectedInput,
                            sort: "asc",
                          });
                        }}
                        type="button"
                        variant={selectedInput.sort == "asc" ? "link" : "ghost"}
                        className="w-full hover:no-underline"
                      >
                        <ArrowUpNarrowWide />
                        <p className="flex-1 text-left">{v.ascLabel}</p>
                      </Button>
                    </Link>
                    <Link href={`${url}field=${selectedInput.field}&sort=desc`}>
                      <Button
                        type="button"
                        onClick={() => {
                          setSelected({
                            ...selectedInput,
                            sort: "desc",
                          });
                        }}
                        variant={
                          selectedInput.sort == "desc" ? "link" : "ghost"
                        }
                        className="w-full hover:no-underline"
                      >
                        <ArrowDownNarrowWide />
                        <p className="flex-1 text-left">{v.descLabel}</p>
                      </Button>
                    </Link>
                  </div>
                );
              })}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default Index;
