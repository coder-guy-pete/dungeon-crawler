import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, type DocumentNode } from '@apollo/client';
import authService from '../utils/auth';

export interface Field { name: string; label: string; type: string; autoComplete: string; minLength?: number }

interface Props {
    title: string;
    fields: Field[];
    mutation: DocumentNode;
    toVariables: (values: Record<string, string>) => Record<string, unknown>;
    other: { to: string; text: string };
}

export default function AccountForm({ title, fields, mutation, toVariables, other }: Props) {
    const [values, setValues] = useState<Record<string, string>>({});
    const [submit, { error, loading }] = useMutation<Record<string, { token: string }>>(mutation);

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await submit({ variables: toVariables(values) });
            if (data) authService.login(Object.values(data)[0].token);
        } catch {
            // Shown below through `error`.
        }
    };

    return (
        <main className="page title-page">
            <form className="title-card" onSubmit={onSubmit}>
                <h1>{title}</h1>
                {fields.map(({ name, label, ...input }) => (
                    <label key={name}>
                        {label}
                        <input {...input} name={name} required value={values[name] ?? ''} onChange={(e) => setValues({ ...values, [name]: e.target.value })} />
                    </label>
                ))}
                {error && <p className="bad" role="alert">{error.message}</p>}
                <button type="submit" disabled={loading}>{title}</button>
                <p><Link to={other.to}>{other.text}</Link> or <Link to="/">go back</Link></p>
            </form>
        </main>
    );
}
