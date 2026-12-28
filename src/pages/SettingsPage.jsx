import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { updateUser, getCurrentUser } from '../services/api';
import './AuthPage.css';
import Button from '../components/shared/Button';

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
          bio: response.user.bio || '',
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
          bio: data.bio,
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/sign-in');
  };

  return (
    <div className="auth-page">
      <div className="auth-container settings-container">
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
              pattern: {
                value: /^https?:\/\/.+/i,
                message: 'Введите правильный URL',
              },
            })}
          />
          <p className="error">{errors.image?.message}</p>

          <textarea
            className="auth-input settings-bio"
            placeholder="Bio"
            {...register('bio')}
          />
          <p className="error">{errors.bio?.message}</p>

          <p className="error">{errors.root?.message}</p>

          <Button type="submit" className="auth-button">
              Save
          </Button>
        </form>

        <hr className="settings-divider" />

        <button
          className="settings-logout-button"
          type="button"
          onClick={handleLogout}
        >
          Or click here to logout.
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;
