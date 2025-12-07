import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { formDrop, elemDrop } from '../../animation/animation';
import { motion } from 'framer-motion';
import Cookies from "js-cookie";
import Button from "../../components/Button/Button";
import { useSelector } from 'react-redux';

export default function Course() {
    let navigate = useNavigate();
    const { courseId } = useParams();
    const user = useSelector((state) => state.user.currentUser);
    const userId = user?._id
    const [course, setCourse] = useState([]);
    const [lessons, setLessons] = useState([]);
    const [purchase, setPurchase] = useState(false);
    const [loading, setLoading] = useState(false);
  
    useEffect(() => {
        const fetchData = async () => {

            try {
                const [ resCourse, resVerify ] = await Promise.all([
                    axios.get(`http://localhost:5555/api/course/${courseId}`),
                    axios.get(`http://localhost:5555/api/purchase/verify/${courseId}/by/${userId}`),
                ]);
                setCourse(resCourse.data);
                if (resVerify.data.purchased === true) {
                    setLessons(resCourse.data.lessons);
                    setPurchase(true);
                }
                setLoading(true);
            } catch (err) {
                console.log(err.message)
            }
        }
        fetchData();
    }, [userId]);

    const buyCourse = async () => {
        const accessToken = Cookies.get("authToken");
        try {
            const response = await axios.post(`http://localhost:5555/api/purchase/${courseId}`, { userId }, {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                    withCredentials: true,
                });
                setPurchase(true);
                setLessons(course.lessons);
        } catch (error) {
            console.log(error.message);
        }
    }
    
    return (
    <main>
        <motion.section
        variants={formDrop}
        initial="hidden"
        animate="visible"
        className='bg-gray-900 rounded p-8'
        >
        {loading ? (
            <>
            <div className='flex flex-col md:flex-row justify-center gap-10'>
                <img 
                src={`http://localhost:5555/images/${course.image}`}
                className='w-full sm:w-64 h-auto sm:h-64 object-cover'
                alt="courseImage" 
                />
                <div>
                    <h2 className='text-lg'>{course.title}</h2>
                    <p className='text-gray-400 text-sm my-5'>{course.description}</p>
                </div>
            </div>
            <div className='flex flex-col md:flex-row gap-5 border-t-4 border-gray-800 items-start md:items-center justify-between w-full pt-8 mt-8'>
                <motion.dl
                variants={elemDrop}
                initial="hidden"
                animate="visible"
                >
                    <dt className='text-gray-400'>Категория:</dt>
                    <dd>{course.category}</dd>
                </motion.dl>
                <motion.dl
                variants={elemDrop}
                initial="hidden"
                animate="visible"
                >
                    <dt className='text-gray-400'>Стоимость:</dt>
                    {course.price != 0 ? <dd>{course.price}#</dd> : <dd>Free</dd>}
                </motion.dl>
                {purchase && loading ? (
                    <motion.div
                    variants={elemDrop}
                    initial="hidden"
                    animate="visible"
                    >
                        <p>Приобретено</p>
                    </motion.div>
                ) : (
                    <Button type="submit" onClick={buyCourse}>Приобрести</Button>
                )}
            </div>
            </>
        ) : ( <p className='text-center text-xl'>Загрузка...</p> ) }
        </motion.section>
        <motion.section
        variants={formDrop}
        initial="hidden"
        animate="visible"
        className='mt-10'
        >
            
            <motion.h3 
            variants={elemDrop}
            initial="hidden"
            animate="visible"
            className='text-center text-xl my-4'>
                Уроки</motion.h3>
            {loading ? (
            <div className='border-2 border-dashed grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {lessons.map((lesson, key) => {
                    return (
                        <>
                        <motion.article
                        variants={elemDrop}
                        initial="hidden"
                        animate="visible"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300}}
                        key={key}
                        onClick={() => {navigate(`/course/${course._id}/lesson/${lesson._id}`)}}
                        className='p-4 m-6 cursor-pointer border-2 border-gray-800 rounded bg-slate-900'
                        >
                            <img src={`http://localhost:5555/images/${lesson.image}`} alt="lesson image" />  
                            <h3 className='text-sm mt-4'>{key + 1}.{lesson.title}</h3> 
                        </motion.article>
                        </>
                    )
                }) }
            </div>
        ) : <p>Загрузка...</p>}
        </motion.section>
    </main>
  )
}
