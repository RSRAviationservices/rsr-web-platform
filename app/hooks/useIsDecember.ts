"use client";

import { useEffect, useState } from "react";

// True only in December, by the visitor's local date. Read after mount so the
// server render and the first client render match.
export function useIsDecember() {
  const [isDecember, setIsDecember] = useState(false);
  useEffect(() => {
    setIsDecember(new Date().getMonth() === 11);
  }, []);
  return isDecember;
}
