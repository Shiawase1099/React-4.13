import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { updateUser, getCurrentUser } from '../services/api';
import './AuthPage.css';


function SettingsPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
  const token = localStorage.getItem('token');

  if (!token) {
    navigate('/sign-in');
    return;
  }

  getCurrentUser(token)
    .then((response) => {
      reset({
        username: response.user.username,
        email: response.user.email,
        image: response.user.image || '',
      });
    })
    .catch(() => {
      localStorage.removeItem('token');
      navigate('/sign-in');
    });
  }, [navigate, reset]);

  const onSubmit = async (data) => {
    const token = localStorage.getItem('token');

    try {
      await updateUser(
        {
          username: data.username,
          email: data.email,
          password: data.password || undefined,
          image: data.image,
        },
        token,
      );

      navigate('/');
    } catch (error) {
      if (error.errors) {
        Object.entries(error.errors).forEach(([field, messages]) => {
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
          message: 'Не удалось обновить профиль',
        });
      }
    }
  };

  
return (
  <div className="auth-page">
    <div className="auth-container">
      <h1>Edit Profile</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          className="auth-input"
          placeholder="Username"
          {...register('username', {
            required: 'Введите имя пользователя',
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
          placeholder="New password"
          {...register('password', {
            minLength: {
              value: 6,
              message: 'Минимум 6 символов',
            },
            maxLength: {
              value: 40,
              message: 'Максимум 40 символов',
            },
          })}
        />
        <p className="error">{errors.password?.message}</p>

        <input
          className="auth-input"
          placeholder="Avatar image URL"
          {...register('image', {
            required: 'Введите ссылку на аватар',
            pattern: {
              value: /^https?:\/\/.+/i,
              message: 'Введите правильный URL',
            },
          })}
        />
        <p className="error">{errors.image?.message}</p>

        <p className="error">{errors.root?.message}</p>

        <button className="auth-button" type="submit">
          Save
        </button>
      </form>
    </div>
  </div>
);

}

export default SettingsPage;
