import React, { useState } from "react";
import { motion } from "framer-motion";
import Field from "../../components/Field/Field";
import Button from "../../components/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { elemDrop, formDrop } from "../../animation/animation";

export default function Register() {
    let navigate = useNavigate();

    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [image, setImage] = useState(null);
    const [email, setEmail] = useState("");
    const [dateBirth, setDateBirth] = useState(null);
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("firstname", firstname);
        formData.append("lastname", lastname);
        formData.append("image", image);
        formData.append("email", email);
        formData.append("dateBirth", dateBirth);
        formData.append("password", password);

        setLoading(true); // Включаем индикатор загрузки
        setError(null); // Сбрасываем предыдущие ошибки

        try {
            const response = await axios.post(
                "http://localhost:5555/api/user/auth/register",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            console.log("Регистрация успешна:", response.data);
            navigate("/login"); // Перенаправление после успешной регистрации
        } catch (error) {
            console.error("Ошибка регистрации:", error.response?.data || error.message);
            setError(error.response?.data || { message: "Произошла ошибка" });
        } finally {
            setLoading(false); // Отключаем индикатор загрузки
        }
    };

    return (
        <main className="container mx-auto w-2/3">
            <motion.section 
            variants={formDrop}
            initial="hidden"
            animate="visible"
            className="border-2 border-white bg-zinc-950 rounded-lg p-10"
            >
                <motion.h2 
                className="text-center text-xl my-6"
                variants={elemDrop}
                initial="hidden"
                animate="visible"
                >
                    Регистрация
                </motion.h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 m-8">
                    <Field type="text" name="firstname" onChange={(e) => setFirstname(e.target.value)} placeholder="John..." label="Имя"/>
                    <Field type="text" name="lastname" onChange={(e) => setLastname(e.target.value)} placeholder="Doe..." label="Фамилия"/>
                    <Field type="file" name="image" onChange={(e) => setImage(e.target.files[0])} label="Изображение" />
                    <Field type="email" name="email" onChange={(e) => setEmail(e.target.value)} placeholder="gmail@gmail.com" label="email"/>
                    <Field type="date" name="dateBirth" onChange={(e) => setDateBirth(e.target.value)} placeholder="01.01.2000" label="Дата рождения"/>
                    <Field type="password" name="password" onChange={(e) => setPassword(e.target.value)} placeholder="******" label="Пароль"/>
                    <p className="my-2 text-gray-400 text-sm">Есть аккаунт? <Link to="/login" className="text-blue-400">Авторизуйтесь!</Link></p>
                    <Button type="Submit" disabled={loading}>
                      {loading ? "Регистрация..." : "Зарегистрироваться"}
                    </Button>
                </form>
                {error && <p className="text-red-500">{error.message || "Произошла ошибка"}</p>}
            </motion.section>
        </main>
    );
}
