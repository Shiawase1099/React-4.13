import { useForm } from 'react-hook-form';
import Button from '../shared/Button';
import '../article/articleForm.css';

function ArticleForm({ onSubmit, initialValues = {} }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: initialValues.title || '',
      description: initialValues.description || '',
      body: initialValues.body || '',
      tagList: initialValues.tagList?.join(', ') || '',
    },
  });

  const submitForm = (data) => {
    onSubmit({
      title: data.title,
      description: data.description,
      body: data.body,
      tagList: data.tagList
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    });
  };

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <input
        className="auth-input"
        placeholder="Article Title"
        {...register('title', { required: 'Введите заголовок' })}
      />
      <p className="error">{errors.title?.message}</p>

      <input
        className="auth-input"
        placeholder="What is this article about?"
        {...register('description', {
          required: 'Введите описание',
        })}
      />
      <p className="error">{errors.description?.message}</p>

      <textarea
        className="auth-input"
        placeholder="Write your article (in markdown)"
        {...register('body', { required: 'Введите текст статьи' })}
      />
      <p className="error">{errors.body?.message}</p>

      <input
        className="auth-input"
        placeholder="Enter tags separated by commas"
        {...register('tagList')}
      />

      <Button type="submit" className="auth-button">
        Publish Article
      </Button>
    </form>
  );
}

export default ArticleForm;