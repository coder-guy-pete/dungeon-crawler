import AccountForm from '../components/AccountForm';
import { LOGIN } from '../graphql/operations';

export default function Login() {
    return (
        <AccountForm
            title="Log in" mutation={LOGIN} toVariables={(values) => values}
            fields={[
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
            ]}
            other={{ to: '/signup', text: 'Make an account' }}
        />
    );
}
