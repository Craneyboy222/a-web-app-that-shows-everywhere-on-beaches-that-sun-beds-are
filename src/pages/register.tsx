import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, errors } = useForm();
  const { registerUser, error } = useAuth();

  const onSubmit = (data: any) => {
    registerUser(data);
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl mb-4">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input name="username" label="Username" ref={register({ required: true })} />
        {errors.username && <span className="text-red-500">Username is required</span>}

        <Input name="email" label="Email" ref={register({ required: true })} />
        {errors.email && <span className="text-red-500">Email is required</span>}

        <Input type="password" name="password" label="Password" ref={register({ required: true })} />
        {errors.password && <span className="text-red-500">Password is required</span>}

        {error && <span className="text-red-500">{error}</span>}

        <Button type="submit">Register</Button>
      </form>
    </div>
  );
};

export default RegisterPage;