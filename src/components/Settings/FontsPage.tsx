import { useSettings } from '../../context/SettingsContext';
import { FONTS, SAMPLE } from '../../designs/fonts';
import type { FontChoices } from '../../types';
import { Icon } from '../ui';

const PARTS: { of: keyof FontChoices; title: string; language: string }[] = [{ of: 'hindi', title: 'Panchang', language: 'hindi' }, { of: 'urdu', title: 'Urdu', language: 'urdu' }, { of: 'english', title: 'English', language: 'english' }];

/** The lettering of each script, each choice written in itself. */
export function FontsPage() {
  const { settings, updateSettings } = useSettings(), { fonts } = settings;
  return (<>
    {PARTS.map(({ of, title, language }) => (
      <div key={of} className="settings-card font-choices" role="radiogroup" aria-label={`${title} font`}>
        <h3>{title}</h3>
        {FONTS[of].map((f) => (
          <button key={f.value} type="button" role="radio" aria-checked={fonts[of] === f.value} onClick={() => updateSettings({ fonts: { ...fonts, [of]: f.value } })}>
            <span><b>{f.name}</b><small>{f.about}</small></span>
            <span className={`font-sample ${language}`} lang={language === 'hindi' ? 'hi' : language === 'urdu' ? 'ur' : 'en'} style={f.value === 'own' ? undefined : { fontFamily: `'${f.value}'` }}><i>{SAMPLE[of][0]}</i><i>{SAMPLE[of][1]}</i></span>
            <span className="font-tick" aria-hidden>{fonts[of] === f.value && <Icon name="tick" size={18} />}</span>
          </button>
        ))}
      </div>
    ))}
    <p className="form-hint">The fonts are used in every design, and on the pages you print.</p>
  </>);
}
