
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';
import './AuthPage.css';
import Button from '../components/shared/Button';


function RegisterPage() {
  const navigate = useNavigate();

const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      const response = await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
      });

      localStorage.setItem('token', response.user.token);
      window.dispatchEvent(new Event('authChanged'));

      navigate('/');
    } 
     catch (error) {
  const serverErrors = error.errors;

  if (serverErrors) {
    Object.entries(serverErrors).forEach(([field, messages]) => {
      const message = Array.isArray(messages)
        ? messages.join(', ')
        : String(messages);

      if (
        field === 'username' ||
        field === 'email' ||
        field === 'password'
      ) {
        setError(field, {
          type: 'server',
          message,
        });
      } else {
        setError('root', {
          type: 'server',
          message,
        });
      }
    });
  } else {
    setError('root', {
      type: 'server',
      message: error.message || 'Ошибка регистрации. Попробуйте ещё раз.',
    });
    }
   }
  };

  
return (
  <div className="auth-page">
    <div className="auth-container">
      <h1>Sign Up</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          className="auth-input"
          placeholder="Username"
          {...register('username', {
            required: 'Введите имя пользователя',
            minLength: { value: 3, message: 'Минимум 3 символа' },
            maxLength: { value: 20, message: 'Максимум 20 символов' },
          })}
        />
        <p className="error">{errors.username?.message}</p>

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
            minLength: { value: 6, message: 'Минимум 6 символов' },
            maxLength: { value: 40, message: 'Максимум 40 символов' },
          })}
        />
        <p className="error">{errors.password?.message}</p>

        <input
          className="auth-input"
          type="password"
          placeholder="Repeat Password"
          {...register('repeatPassword', {
            required: 'Повторите пароль',
            validate: (value) =>
              value === password || 'Пароли не совпадают',
          })}
        />
        <p className="error">{errors.repeatPassword?.message}</p>

        <label className="agreement">
          <input
            type="checkbox"
            {...register('agreement', {
              required: 'Необходимо согласиться',
            })}
          />
          Я согласен на обработку персональных данных
        </label>
        <p className="error">{errors.agreement?.message}</p>

        <p className="error">{errors.root?.message}</p>

        <Button type="submit" className="auth-button">
              Sign Up
        </Button>
      </form>

      <p className="auth-link">
        Уже есть аккаунт? <Link to="/sign-in">Sign In</Link>
      </p>
    </div>
  </div>
);

}

export default RegisterPage;
