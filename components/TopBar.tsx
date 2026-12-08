import { GROUP } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <span>
          Manufacturing roots since {GROUP.rootsSince} · {GROUP.patents} patents · {GROUP.clients} clients worldwide
        </span>
        <span>
          One accountable partner |{" "}
          <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
        </span>
      </div>
    </div>
  );
}
