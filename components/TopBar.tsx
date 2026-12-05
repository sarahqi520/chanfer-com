import { GROUP } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <span>Manufacturing roots since 2011 · {GROUP.patents} patents · {GROUP.clients} clients worldwide</span>
        <span>
          One group · One brand · One accountable partner |{" "}
          <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
        </span>
      </div>
    </div>
  );
}
