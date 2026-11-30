"use client";

import { useSearchParams } from "next/navigation";
import ContactForm, { TOPICS, type TopicId } from "@/components/contact/ContactForm";

/** Pre-selects a topic from `?topic=…` (e.g. `/contact?topic=small-business`). */
export default function ContactFormFromQuery() {
  const topic = useSearchParams().get("topic");
  const match = TOPICS.find(([id]) => id === topic)?.[0] as TopicId | undefined;
  return <ContactForm initialTopic={match} />;
}
