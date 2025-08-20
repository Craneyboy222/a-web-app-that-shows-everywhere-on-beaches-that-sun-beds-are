import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const LoginPage: React.FC = () => {
  const { register, handleSubmit, errors } = useForm();
  const { login, error } = useAuth();

  const onSubmit = (data: any) => {
    login(data);
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl mb-4">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input name="email" label="Email" ref={register({ required: true })} />
        {errors.email && <span className="text-red-500">Email is required</span>}

        <Input type="password" name="password" label="Password" ref={register({ required: true })} />
        {errors.password && <span className="text-red-500">Password is required</span>}

        {error && <span className="text-red-500">{error}</span>}

        <Button type="submit">Login</Button>
      </form>
    </div>
  );
};

export default LoginPage;