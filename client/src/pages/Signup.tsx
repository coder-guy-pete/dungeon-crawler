import AccountForm from '../components/AccountForm';
import { SIGNUP } from '../graphql/operations';

export default function Signup() {
    return (
        <AccountForm
            title="Sign up" mutation={SIGNUP} toVariables={(input) => ({ input })}
            fields={[
                { name: 'username', label: 'Name', type: 'text', autoComplete: 'username' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                { name: 'password', label: 'Password (8 or more characters)', type: 'password', autoComplete: 'new-password', minLength: 8 },
            ]}
            other={{ to: '/login', text: 'Log in' }}
        />
    );
}
