import { GROUP } from "@/lib/data";
import { fill, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { locale: Locale; ui: Dictionary["ui"] };

export default function TopBar({ locale, ui }: Props) {
  void locale; // locale is part of the component contract; numbers come from GROUP.
  return (
    <div className="topbar">
      <div className="wrap">
        <span>
          {fill(ui.topbar.left, {
            rootsSince: GROUP.rootsSince,
            patents: GROUP.patents,
            clients: GROUP.clients,
          })}
        </span>
        <span>
          {ui.topbar.right} |{" "}
          <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
        </span>
      </div>
    </div>
  );
}
