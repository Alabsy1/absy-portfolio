import ClientHome from "@/components/ClientHome";

/**
 * Root page — stays as a Server Component.
 * All client interactivity (loader state, layout animations) lives in ClientHome.
 */
export default function Home() {
  return <ClientHome />;
}
