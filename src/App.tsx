import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import Welcome from "./onboarding/Welcome";
import { I18nProvider, useI18n } from "./i18n";
import { CATALOG, PRESET_APPS } from "./appCatalog";
import type { SetupDraft } from "./settings";

const RUSTONOS_REPO = "https://github.com/Mentetiq/RustonOS";

function Summary({ draft, onRestart }: { draft: SetupDraft; onRestart: () => void }) {
  const { t, info } = useI18n();
  const apps = CATALOG.filter((a) => draft.installed.includes(a.id)).length;
  return (
    <div className={"demo-done" + (draft.light ? " is-light" : "")}>
      <div className="demo-done-card">
        <span className="demo-done-mark" aria-hidden="true">
          ✓
        </span>
        <h1>{t("Всё готово")}</h1>
        <p>{t("RustonOS настроен. Рабочий стол уже ждёт вас.")}</p>
        <ul>
          <li>
            <span>{t("Язык")}</span>
            <b lang={info.code} dir={info.dir}>
              {info.native}
            </b>
          </li>
          <li>
            <span>{t("Приложения")}</span>
            <b>{apps} / {CATALOG.length}</b>
          </li>
          <li>
            <span>{t("Тема")}</span>
            <b>{draft.light ? t("Светлая") : t("Тёмная")}</b>
          </li>
        </ul>
        <div className="demo-done-actions">
          <button type="button" className="demo-btn primary" onClick={onRestart}>
            <RotateCcw size={16} />
            {t("Пройти приветствие заново")}
          </button>
          <a className="demo-btn" href={RUSTONOS_REPO} target="_blank" rel="noreferrer">
            RustonOS
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [draft, setDraft] = useState<SetupDraft>({
    locale: "en",
    installed: [...PRESET_APPS.comfort],
    light: false,
  });
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  const restart = () => {
    setDone(false);
    setLeaving(false);
  };

  return (
    <I18nProvider locale={draft.locale}>
      {done ? (
        <Summary draft={draft} onRestart={restart} />
      ) : (
        <Welcome
          draft={draft}
          replay={false}
          initialStep={0}
          leaving={leaving}
          motion
          onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
          onComplete={() => setLeaving(true)}
          onCancel={restart}
          onExited={() => setDone(true)}
        />
      )}
    </I18nProvider>
  );
}
