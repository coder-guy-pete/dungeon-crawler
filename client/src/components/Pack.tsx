import { useState } from 'react';
import type { Game, Item } from '../game/types';
import type { Move } from '../graphql/operations';
import { Icon } from '../sprites/Icon';

const SLOT_NAMES: Record<string, string> = { weapon: 'Weapon', offhand: 'Off hand', armor: 'Armor', trinket: 'Trinket' };
const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);

/** What would change if `item` replaced `worn`. */
function difference(item: Item, worn: Item | null) {
    const labels = [...new Set([...item.effects, ...(worn?.effects ?? [])].map((e) => e.label))];
    const value = (i: Item | null, label: string) => i?.effects.find((e) => e.label === label)?.value ?? 0;
    return labels.map((label) => ({ label, change: value(item, label) - value(worn, label) })).filter((d) => d.change);
}

interface Props { game: Game; busy: boolean; onMove: (move: Move, variables: Record<string, string>) => void }

/** Worn gear and the satchel, with a closer look at whichever thing is picked. */
export default function Pack({ game, busy, onMove }: Props) {
    const [picked, setPicked] = useState<string | null>(null);
    const wornSlot = game.gear.find((g) => g.item && `worn:${g.item.id}` === picked);
    const item = wornSlot?.item ?? game.satchel.find((i) => `held:${i.id}` === picked) ?? null;
    const current = item?.slot ? game.gear.find((g) => g.slot === item.slot)?.item ?? null : null;
    const stopped = busy || game.tense || game.status !== 'alive';
    const pick = (key: string) => setPicked(picked === key ? null : key);

    return (
        <section className="box pack" aria-label="Gear and satchel">
            <h2>Gear</h2>
            <ul className="slots">
                {game.gear.map(({ slot, item: worn }) => (
                    <li key={slot}>
                        <button
                            className="slot" disabled={!worn} aria-pressed={picked === `worn:${worn?.id}`}
                            onClick={() => worn && pick(`worn:${worn.id}`)}
                            aria-label={`${SLOT_NAMES[slot]}: ${worn?.name ?? 'empty'}`} title={worn?.name ?? SLOT_NAMES[slot]}
                        >
                            <Icon id={worn?.id ?? 'empty'} size={40} />
                        </button>
                        <small aria-hidden>{SLOT_NAMES[slot]}</small>
                    </li>
                ))}
            </ul>
            <h2>Satchel</h2>
            {game.satchel.length === 0 && <p className="faint">Empty.</p>}
            <ul className="satchel">
                {game.satchel.map((held) => (
                    <li key={held.id}>
                        <button
                            className="slot" aria-pressed={picked === `held:${held.id}`} onClick={() => pick(`held:${held.id}`)}
                            aria-label={held.qty > 1 ? `${held.name}, ${held.qty}` : held.name} title={held.name}
                        >
                            <Icon id={held.id} size={40} />
                            {held.qty > 1 && <span className="qty" aria-hidden>{held.qty}</span>}
                        </button>
                    </li>
                ))}
            </ul>
            {item && (
                <div className="detail">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    {item.effects.length > 0 && <p className="effects">{item.effects.map((e) => <span key={e.label} className={e.value > 0 ? 'good' : 'bad'}>{e.label} {signed(e.value)}</span>)}</p>}
                    {item.perk && <p className="perk">{item.perk}</p>}
                    {item.heal && <p className="perk">Restores {item.heal} health.</p>}
                    {!wornSlot && current && (
                        <p className="effects">Instead of {current.name}: {difference(item, current).map((d) => <span key={d.label} className={d.change > 0 ? 'good' : 'bad'}>{d.label} {signed(d.change)}</span>)}</p>
                    )}
                    {wornSlot && <button disabled={stopped} onClick={() => onMove('unequip', { slot: wornSlot.slot })}>Take off</button>}
                    {!wornSlot && item.slot && <button disabled={stopped} onClick={() => { onMove('equip', { item: item.id }); setPicked(null); }}>Equip</button>}
                    {item.heal && <button disabled={stopped || game.hero.hp >= game.hero.maxHp} onClick={() => onMove('useItem', { item: item.id })}>Use</button>}
                </div>
            )}
            {game.tense && game.status === 'alive' && <p className="tense">No time to change gear!</p>}
        </section>
    );
}
