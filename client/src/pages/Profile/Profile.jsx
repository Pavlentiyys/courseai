import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import Cookies from "js-cookie";
import axios from "axios";
import { elemDrop, formDrop } from '../../animation/animation';
import avatarImg from "../../assets/img/avatar.webp";
import { useSelector } from 'react-redux';

export default function Profile() {
    const user = useSelector((state) => state.user.currentUser);
    const [statistic, setStatistic] = useState({});

    useEffect(() => {
      const fetchData = async () => {
          const token = Cookies.get("authToken");
          if (!token) {
              console.error("Токен не найден");
              return;
          }

          try {
              const response = await axios.get("http://localhost:5555/api/user/statistic", {
                  headers: {
                      Authorization: `Bearer ${token}`,
                  },
                  withCredentials: true
              });
              setStatistic(response.data);
              console.log(response.data);
          } catch (err) {
              console.error({ err: err.message });
          }
      };
      if (user) {
        fetchData();
      }
  }, [user]);

  if (!user) {
    return <div className="text-center">Загрузка...</div>;
  }


    const dateBirth = user.dateBirth ? new Date(user.dateBirth) : null;
    const formattedDate = dateBirth
        ? dateBirth.toLocaleString("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
        : "Дата рождения не указана";

    return (
        <main className='mx-auto flex flex-col md:flex-row justify-between gap-10'>
            <motion.section
                variants={formDrop}
                initial="hidden"
                animate="visible"
                className='flex flex-col items-center gap-2 py-8 px-6 border-2 rounded bg-slate-900'
            >
                {user.image ? (
                    <img src={`http://localhost:5555/images/${user.image}`} alt="avatar" />
                ) : (
                    <img src={avatarImg} className='h-72 md:size-64 rounded border-2' alt='avatar'/>
                )}
                <>
                    <p>{user.firstname} {user.lastname}</p>
                    <span className='text-sm text-gray-400'>{user.email}</span>
                    <p>{user.coins} ХэшКоинов</p>
                </>
            </motion.section>
            <motion.section
                variants={formDrop}
                initial="hidden"
                animate="visible"
                className='w-full md:w-2/3 border-2 bg-slate-900 p-4'
            >
                <h3 className='text-center mb-3'>Статистика</h3>
                <motion.dl
                variants={elemDrop}
                initial="hidden"
                animate="visible"
                className='px-4'
                >
                  <dt className='text-gray-400'>Дата рождения:</dt>
                  <dd>{formattedDate}</dd>
                  <dt className='text-gray-400 mt-2'>Куплено курсов:</dt>
                  <dd>{statistic.countCourses}</dd>
                </motion.dl>
            </motion.section>
        </main>
    );
}

