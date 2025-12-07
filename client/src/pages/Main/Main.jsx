import React, { useState, useEffect } from 'react';
import axios from "axios";
import { motion } from "framer-motion";
import Button from "../../components/Button/Button";
import { elemDrop, formDrop } from "../../animation/animation";
import { useNavigate, Link } from "react-router-dom";
import acceptIcon from "../../assets/icons/accept.png";
import { useSelector } from 'react-redux';

export default function Main() {
  const user = useSelector((state) => state.user.currentUser);
  let navigate = useNavigate();
  const [courses, setCourses] = useState([]);
 
  useEffect(() => {
    axios.get("http://localhost:5555/api/course").then((response) => {
      setCourses(response.data.slice(0, 4));
    }).catch((err) => {
      console.log(err.message)
    });
  }, []);

  const handleStartLearning = () => {
    if (user) {
      navigate("/courses");
    } else {
      navigate("/register");
    }
  };


  return (
    <div className="container mx-auto my-4">
      <main>
        <motion.section
        variants={formDrop}
        initial="hidden"
        animate="visible"
          className="border-b-2 border-dashed mt-4 pb-20"
        >
          <div className="flex flex-col bg-slate-900 rounded py-16 gap-12">
          < h2 className="text-blue-400 text-xl text-center font-bold">TrainyAi </h2>
            <p className="text-lg text-center mx-auto w-2/3">Учись умнее, учись быстрее — будущее IT начинается с <span className="text-blue-400">тебя!
            </span></p>
            <div className="mx-auto w-72">
              <Button type="Button" onClick={handleStartLearning} className="text-sm">Начать обучение</Button>
            </div>
            
          </div>
        </motion.section>
        <motion.section
        variants={formDrop}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full my-5 pt-4 pb-24 border-b-2 border-dashed"
        >
          <h3 className="text-center text-lg my-12 text-blue-400">
            Почему именно мы?
          </h3>
          <ul className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 my-8">
            <motion.li 
            variants={elemDrop} 
            initial="hidden" 
            animate="visible" 
            className="flex bg-slate-900 items-start w-full gap-2.5 px-4 py-8 border-2 text-md"
            >
              <img src={acceptIcon} alt="good" />Курсы от лучших экспертов в сфере IT
            </motion.li>
            <motion.li 
            variants={elemDrop} 
            initial="hidden" 
            animate="visible" 
            className="flex bg-slate-900 items-start w-full gap-2.5 px-4 py-8 border-2 text-md"
            >
              <img src={acceptIcon} alt="good" />Продвинутая техника обучения с применением AI технологий
            </motion.li>
            <motion.li 
            variants={elemDrop} 
            initial="hidden" 
            animate="visible" 
            className="flex bg-slate-900 items-start w-full gap-2.5 px-4 py-8 border-2 text-md"
            >
              <img src={acceptIcon} alt="good" />Возможность получить сертификат после прохождения курсов
            </motion.li>
            <motion.li 
            variants={elemDrop} 
            initial="hidden" 
            animate="visible" 
            className="flex bg-slate-900 items-start w-full gap-2.5 px-4 py-8 border-2 text-md"
            >
              <img src={acceptIcon} alt="good" />В качестве ментора выступает искусственный интеллект</motion.li>
            <motion.li 
            variants={elemDrop} 
            initial="hidden" 
            animate="visible" 
            className="flex bg-slate-900 items-start w-full gap-2.5 px-4 py-8 border-2 text-md"
            >
              <img src={acceptIcon} alt="good" />Возможность обучаться в любое время, вне зависимости от местоположения</motion.li>
            <motion.li 
            variants={elemDrop} 
            initial="hidden" 
            animate="visible" 
            className="flex bg-slate-900 items-start w-full gap-2.5 px-4 py-8 border-2 text-md"
            >
              <img src={acceptIcon} alt="good" />Мгновенные результаты тестов и персональные советы от ИИ</motion.li>
          </ul>
        </motion.section>
        <motion.section 
        variants={formDrop} 
        initial="hidden" 
        animate="visible" 
        className="mx-auto w-full my-10 pt-4 pb-24 border-b-2 border-dashed"
        >
          <h3 className="text-center text-blue-400 text-lg">Популярные курсы</h3>
          <div className="grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-8">
            {courses.map((course, key) => {
                return (
                  <motion.article 
                  variants={elemDrop} 
                  initial="hidden" 
                  animate="visible" 
                  whileHover={{ scale: 1.1 }} 
                  key={key} 
                  onClick={() => {navigate(`/course/${course._id}`)}}
                  className='cursor-pointer border-2 border-white px-4 py-4'
                  >
                    <img className='mt-2 mb-3 w-full h-48 object-cover' src={`http://localhost:5555/images/${course.image}`} alt="image" />
                    <h4>{course.title}</h4>
                    <p className='text-sm text-gray-400'>{course.category}</p>
                    {course.price != 0 ? <p>{course.price}#</p> : <p>Free</p> } 
                  </motion.article>
                )
              }) }
          </div>
            <div className='mx-auto text-center w-full'>
              <Link to="/courses" className="text-blue-400 text-lg">Подробнее...</Link>
            </div>
        </motion.section>
      </main>
    </div>
  )
}
