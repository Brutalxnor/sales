"use client";

import Error from "next/error";
import { useEffect } from "react";

function GlobalError({ error }) {
  useEffect(() => {
    // Optionally log error to another service or console
    console.error(error);
  }, [error]);

  return <Error statusCode={500} title="An unexpected error has occurred" />;
}

export default GlobalError;
