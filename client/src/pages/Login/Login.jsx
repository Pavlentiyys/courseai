import React, { useState } from 'react';
import { motion } from "framer-motion";
import { formDrop, elemDrop } from "../../animation/animation";
import Field from "../../components/Field/Field";
import Button from "../../components/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
// import axios from "axios";
import { useDispatch } from 'react-redux';
import { login } from "../../features/user";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(login({ email, password })).then((action) => {
      if (action.payload?.token) {
        Cookies.set("authToken", action.payload.token);
        navigate("/");
        window.location.reload();
      } else {
        setError("Ошибка: токен не найден");
      }
    });

};

  return (
    <div className="-z-10 inset-0 flex justify-center items-center">
      <motion.section
        variants={formDrop}
        initial="hidden"
        animate="visible"
        className="border-2 border-white bg-zinc-950 rounded-lg w-full sm:w-3/4 md:p-10"
      >
        <motion.h2
          className="text-center text-xl my-6"
          variants={elemDrop}
          initial="hidden"
          animate="visible"
        >
          Авторизация
        </motion.h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 m-8">
          <Field
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@gmail.com"
            label="EMail"
          />
          <Field
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
            label="Пароль"
          />
          <p className="my-2 text-gray-400 text-sm">
            Нет аккаунта? <Link to="/register" className="text-blue-400">Зарегистрируйтесь!</Link>
          </p>
          <Button type="submit" disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </Button>
        </form>
        {error && <p className="text-red-500">{error}</p>}
      </motion.section>
    </div>
  );
}
