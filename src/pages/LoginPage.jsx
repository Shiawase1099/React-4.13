
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import './AuthPage.css';


function LoginPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      });

      localStorage.setItem('token', response.user.token);

      navigate('/');
    } catch (error) {
      const serverErrors = error.errors;

      if (serverErrors) {
        Object.entries(serverErrors).forEach(([field, messages]) => {
          setError(field, {
            type: 'server',
            message: Array.isArray(messages)
              ? messages.join(', ')
              : String(messages),
          });
        });
      } else {
        setError('root', {
          type: 'server',
          message: 'Не удалось войти. Проверьте данные.',
        });
      }
    }
  };

  
return (
  <div className="auth-page">
    <div className="auth-container">
      <h1>Sign In</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          className="auth-input"
          placeholder="Email address"
          {...register('email', {
            required: 'Введите email',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: 'Введите правильный email',
            },
          })}
        />
        <p className="error">{errors.email?.message}</p>

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          {...register('password', {
            required: 'Введите пароль',
          })}
        />
        <p className="error">{errors.password?.message}</p>

        <p className="error">{errors.root?.message}</p>

        <button className="auth-button" type="submit">
          Sign In
        </button>
      </form>

      <p className="auth-link">
        Нет аккаунта? <Link to="/sign-up">Sign Up</Link>
      </p>
    </div>
  </div>
);

}

export default LoginPage;
