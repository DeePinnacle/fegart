"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import styles from "./contact-map.module.css";

const ContactMapCanvas = dynamic(() => import("./contact-map-canvas"), {
  ssr: false,
  loading: () => (
    <div className={styles.loading} role="status">
      <MapPin aria-hidden="true" className="size-6 text-[#e1556b]" />
      <span>Loading map…</span>
    </div>
  ),
});

export default function ContactMap() {
  return (
    <div className="h-[24rem] sm:h-[30rem] lg:h-[35rem]">
      <ContactMapCanvas />
    </div>
  );
}
