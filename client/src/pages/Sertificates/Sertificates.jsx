import React, { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { motion } from "framer-motion";
import { formDrop, elemDrop } from "../../animation/animation";
import { useNavigate } from "react-router-dom";

export default function Sertificates() {
  let navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const token = Cookies.get("authToken");

      if (!token) {
        console.error("Токен отсутствует");
        return;
      }

      try {
        const response = await axios.get("http://localhost:5555/api/course/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        });
        setCourses(Array.isArray(response.data) ? response.data : []);
        setLoading(true);
      } catch (err) {
        console.error("Ошибка при выполнении запроса:", err.response?.data || err.message, err);
      }
    };
    fetchData();
  }, []);

  if (courses.length == 0) {
    return <div className="text-center text-xl">У вас нету курсов</div>
  }

  return (
    <main>
      <motion.section 
        variants={formDrop} 
        initial="hidden" 
        animate="visible" 
        className="mx-auto w-full"
        >
          <h2 className="mb-10 text-center text-xl">Мои курсы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {loading ? (
              <>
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
                    <img className='mt-2 mb-3 w-full object-cover' src={`http://localhost:5555/images/${course.image}`} alt="image" />
                    <h4>{course.title}</h4>
                    <p className='text-sm text-gray-400'>{course.category}</p>
                  </motion.article>
                );
              })}
              </>
            ) : (
              <h2 className="text-center text-xl">Загрузка...</h2>
            )}
            </div>
            </motion.section>
    </main>
  );
}
