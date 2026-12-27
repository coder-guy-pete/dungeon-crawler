import { useCallback, useEffect, useState } from 'react';
import { useApolloClient, type ApolloError } from '@apollo/client';
import { GAME, MOVES, type Move } from '../graphql/operations';
import type { Game as GameState } from '../game/types';
import { isMuted, playSound, setMuted } from '../game/sound';
import authService from '../utils/auth';
import SceneStage from '../components/SceneStage';
import TextBox from '../components/TextBox';
import ChoiceMenu from '../components/ChoiceMenu';
import DiceRoll from '../components/DiceRoll';
import HeroPanel from '../components/HeroPanel';
import Pack from '../components/Pack';
import EndPage from '../components/EndPage';

const wornIds = (game: GameState) => Object.fromEntries(game.gear.map((g) => [g.slot, g.item?.id ?? null]));

export default function Game() {
    const client = useApolloClient();
    /** The page on screen. */
    const [game, setGame] = useState<GameState | null>(null);
    /** The page the dice are about to turn to. */
    const [rolled, setRolled] = useState<GameState | null>(null);
    const [typed, setTyped] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [muted, setMutedState] = useState(isMuted);
    const [confirming, setConfirming] = useState(false);

    const fail = useCallback((err: unknown) => {
        const { graphQLErrors = [], message } = err as ApolloError;
        if (graphQLErrors.some((e) => e.extensions?.code === 'UNAUTHENTICATED')) authService.logout();
        else setError(graphQLErrors[0]?.message ?? message ?? 'Something went wrong.');
    }, []);

    const load = useCallback(async () => {
        const { data } = await client.query<{ game: GameState }>({ query: GAME, fetchPolicy: 'no-cache' });
        setGame(data.game);
        // Left in the middle of a failed roll: put the dice back on the table.
        setRolled(data.game.awaitingLuck ? data.game : null);
    }, [client]);

    useEffect(() => { load().catch(fail); }, [load, fail]);

    const show = useCallback((next: GameState) => {
        if (game) {
            if (next.status === 'dead' && game.status === 'alive') playSound('death');
            else if (next.status === 'ended') playSound('ending');
            else if (next.hero.hp < game.hero.hp) playSound('hurt');
            else if (next.hero.hp > game.hero.hp) playSound('heal');
        }
        setGame(next);
        setRolled(null);
        window.scrollTo({ top: 0 });
    }, [game]);

    const move = useCallback(async (name: Move, variables: Record<string, unknown> = {}) => {
        if (busy) return;
        setBusy(true);
        setError(null);
        setConfirming(false);
        try {
            const { data } = await client.mutate<{ game: GameState }>({ mutation: MOVES[name], variables, fetchPolicy: 'no-cache' });
            const next = data!.game;
            if ((name === 'choose' || name === 'resolveRoll') && next.roll) setRolled(next);
            else if (name === 'equip' || name === 'unequip') { playSound('equip'); setGame(next); }
            else if (name === 'useItem') { playSound('heal'); setGame(next); }
            else { playSound('select'); show(next); }
        } catch (err) {
            fail(err);
            // Another tab may have moved on; show where the story really is.
            await load().catch(() => undefined);
        } finally {
            setBusy(false);
        }
    }, [busy, client, fail, load, show]);

    const choose = useCallback((choiceId: string) => { void move('choose', { choiceId }); }, [move]);

    if (!game) {
        return (
            <main className="page center">
                <p role="status">{error ?? 'Opening the book...'}</p>
                {error && <button onClick={() => { setError(null); load().catch(fail); }}>Try again</button>}
            </main>
        );
    }

    // Changing gear is not a new page, so it should not type the page out again.
    const page = [game.sceneId, game.status, game.note, ...game.text].join('|');
    const ready = typed === page;
    const over = game.status !== 'alive';

    return (
        <main className="page">
            <header className="bar">
                <h1>{game.chapter < 6 ? `Chapter ${game.chapter}: ` : ''}{game.chapterTitle}</h1>
                <nav>
                    <span className="faint">Tales finished {game.record.wins} | Deaths {game.record.losses}</span>
                    <button aria-pressed={!muted} onClick={() => { setMuted(!muted); setMutedState(!muted); }}>Sound {muted ? 'off' : 'on'}</button>
                    {!over && (confirming
                        ? <button className="danger" disabled={busy} onClick={() => void move('newRun')}>Lose this tale?</button>
                        : <button onClick={() => setConfirming(true)}>Start over</button>)}
                    <button onClick={() => authService.logout()}>Log out</button>
                </nav>
            </header>

            {error && <p className="box error" role="alert">{error}</p>}

            <div className="console">
                <div className="story">
                    <div className="frame">
                        <SceneStage
                            art={game.art} cast={game.cast} gear={wornIds(game)} showHero={game.status === 'alive'}
                            label={`${game.title}${game.cast.length ? `, with ${game.cast.join(' and ')}` : ''}`}
                        />
                        <h2 className="scene-title">{game.title}</h2>
                    </div>
                    <TextBox key={page} note={game.note} text={game.text} onDone={() => setTyped(page)} />
                    {ready && !over && (
                        <section className="box menu">
                            <ChoiceMenu choices={game.choices} busy={busy || rolled !== null} onChoose={choose} />
                        </section>
                    )}
                    {ready && over && <EndPage game={game} busy={busy} onTurnBack={() => void move('turnBack')} onNewRun={() => void move('newRun')} />}
                </div>
                <aside>
                    <HeroPanel hero={game.hero} />
                    <Pack game={game} busy={busy || rolled !== null} onMove={(name, variables) => void move(name, variables)} />
                </aside>
            </div>

            {rolled?.roll && (
                <DiceRoll
                    key={rolled.turn} roll={rolled.roll} luck={rolled.hero.luck} awaitingLuck={rolled.awaitingLuck} busy={busy}
                    onLuck={(spendLuck) => void move('resolveRoll', { spendLuck })} onContinue={() => show(rolled)}
                />
            )}
        </main>
    );
}
