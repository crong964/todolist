"use client";
import { useSearchParams } from "next/navigation";
import React, { useMemo } from "react";

const useUrl = () => {
  const u = useSearchParams();
  const url = useMemo(() => {
    let setValues = new Set<string>();

    setValues.add("field");
    setValues.add("sort");
    setValues.add("page");

    let searchParamas = "?";

    u.forEach((v, k) => {
      if (!setValues.has(k)) {
        searchParamas += `${k}=${v}&`;
      }
    });
    if (searchParamas == "?") {
      return searchParamas;
    }
    return `${searchParamas}`;
  }, [u]);
  return { data: { url } };
};

export default useUrl;
