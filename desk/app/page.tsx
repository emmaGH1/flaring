// ponytail: route segment config belongs on the server page, not the client component.
// `useSearchParams` inside `desk-app.tsx` would otherwise force this page dynamic,
// which `output: "export"` (GitHub Pages) cannot render.
export const dynamic = "force-static";

import { DeskPage } from "./desk-app";

export default function Home() {
  return <DeskPage />;
}
