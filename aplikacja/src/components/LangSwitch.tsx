import { getLang, isDraft, LANGS, setLang, t, useLang } from '../i18n'
import { fx } from '../fx'

/** Przełącznik języka (powitanie i profil). Przy wersji roboczej pokazuje etykietę „melnraksts”. */
export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const lang = useLang()
  return (
    <div className={`lang-switch ${compact ? 'compact' : ''}`}>
      <div className="lang-btns" role="radiogroup" aria-label={t('lang.label')}>
        {LANGS.map((l) => (
          <button key={l.id} type="button" role="radio" aria-checked={lang === l.id} lang={l.id}
            className={`lang-btn ${lang === l.id ? 'on' : ''}`}
            onClick={() => { fx('tap'); setLang(l.id) }}>
            {l.name}
          </button>
        ))}
      </div>
      {isDraft(lang) && <DraftNote />}
    </div>
  )
}

/** Widoczne oznaczenie wersji roboczej tłumaczenia (LV: „melnraksts”). */
export function DraftNote() {
  return <p className="draft-note" role="note"><span className="draft-tag">{getLang() === 'lv' ? 'melnraksts' : 'draft'}</span> {t('lang.draft')}</p>
}

/** Nazwa aplikacji: po angielsku „Guliwera Academy”, w PL i LV „Akademia Guliwera”. */
export function Brand() {
  return getLang() === 'en' ? <><i>Guliwera</i> Academy</> : <>Akademia <i>Guliwera</i></>
}
