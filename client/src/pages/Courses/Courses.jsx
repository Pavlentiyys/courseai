import React, { useState, useEffect } from 'react';
import axios from "axios";
import { motion } from "framer-motion";
import { elemDrop, formDrop } from '../../animation/animation';
import Field from '../../components/Field/Field';
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";

export default function Courses() {
    let navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
          setLoading(true);
          try {
            const [coursesRes, categoriesRes] = await Promise.all([
              axios.get("http://localhost:5555/api/course/"),
              axios.get("http://localhost:5555/api/category")
            ]);
            setCourses(coursesRes.data);
            setCategories(categoriesRes.data);
            setLoading(false);
          } catch (err) {
            console.log(err.message);
          }
        };
        fetchData();
    }, []);

    const filteredCourses = courses.filter(course => 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === "" || course.category === selectedCategory)
    );

    return (
    <main>
        <Field 
        type="search" 
        placeholder="Поиск"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        />
        {loading ? (
          <p className='text-center text-xl my-10'>Loading...</p>
        ) : (
          <>
          <div className='flex flex-wrap items-center gap-5 text-sm mt-8 mb-12'>
            <Button 
              type="button" 
              onClick={() => setSelectedCategory("")} // Сброс фильтра
              className={selectedCategory === "" ? "bg-gray-800 text-white" : ""}
            >
              Все
            </Button>
            {categories.map((category, key) => (
              <Button 
                key={key} 
                type="button" 
                onClick={() => setSelectedCategory(category.category)} 
                className={selectedCategory === category.category ? "bg-gray-800 text-white" : ""}
              >
                {category.category}
              </Button>
            ))}
          </div>
          
        <motion.section 
        variants={formDrop} 
        initial="hidden" 
        animate="visible" 
        className="mx-auto w-full"
        >
          <div className="grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredCourses.map((course, key) => {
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
                    {course.price !== 0 ? <p>{course.price}#</p> : <p>Free</p>} 
                  </motion.article>
                );
              })}
          </div>
        </motion.section>
          </>
        )}
    </main>
  );
}
