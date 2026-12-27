import type { Hero } from '../game/types';
import { Icon } from '../sprites/Icon';

const STATS = [['strength', 'Strength'], ['dexterity', 'Dexterity'], ['wisdom', 'Wisdom'], ['charm', 'Charm']] as const;

export default function HeroPanel({ hero }: { hero: Hero }) {
    const share = hero.hp / hero.maxHp;
    return (
        <section className="box hero" aria-label="You">
            <div className="meter-row">
                <Icon id="heart" size={24} />
                <div className="meter" role="meter" aria-label="Health" aria-valuemin={0} aria-valuemax={hero.maxHp} aria-valuenow={hero.hp}>
                    <div className={share > 0.5 ? 'good' : share > 0.25 ? 'even' : 'bad'} style={{ width: `${share * 100}%` }} />
                </div>
                <b data-testid="hp">{hero.hp}/{hero.maxHp}</b>
            </div>
            <div className="meter-row luck" role="img" aria-label={`Luck ${hero.luck} of ${hero.maxLuck}`} title="Spend Luck to re-roll a failed check">
                {Array.from({ length: hero.maxLuck }, (_, i) => <span key={i} className={i < hero.luck ? '' : 'spent'}><Icon id="luck" size={24} /></span>)}
            </div>
            <ul className="stats">
                {STATS.map(([key, name]) => <li key={key} title={name}><Icon id={key} size={24} /><span>{name}</span><b>{hero[key]}</b></li>)}
                <li title="Damage soaked from each hit"><Icon id="leather-shield" size={24} /><span>Block</span><b>{hero.block}</b></li>
                <li title="Memories recovered"><Icon id="memory" size={24} /><span>Memories</span><b>{hero.memories}</b></li>
            </ul>
        </section>
    );
}
