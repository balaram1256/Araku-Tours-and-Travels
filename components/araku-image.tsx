"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { official } from "@/lib/araku";

export default function ArakuImage({ photo, ...props }: ImageProps & { photo: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      {...props}
      src={failed ? props.src : official(`/${photo}`)}
      alt={failed ? "" : props.alt}
      unoptimized={!failed}
      onError={() => setFailed(true)}
    />
  );
}
