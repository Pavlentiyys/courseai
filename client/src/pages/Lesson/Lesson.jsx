import React, { useState, useEffect } from 'react';
import axios from "axios";
import { motion } from 'framer-motion';
import { elemDrop, formDrop } from '../../animation/animation';
import { useParams, useNavigate } from 'react-router-dom';
import Button from "../../components/Button/Button";
import { useSelector } from 'react-redux';
import aiImg from "../../assets/icons/star.png"

export default function Lesson() {
    const user = useSelector((state) => state.user.currentUser);
    const email = user?.email;
    const navigate = useNavigate();
    let { courseId } = useParams();
    let { lessonId } = useParams();
    const [lessons, setLessons] = useState([]);
    const [lesson, setLesson] = useState([]);
    const [test, setTest] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [result, setResult] = useState(null);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAnswered, setIsAnswered] = useState(false);
    const [incorrectVariant, setIncorrectVariant] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resCourse, resLesson, resTest, resCheckAnswer] = await Promise.all([
                  axios.get(`http://localhost:5555/api/course/${courseId}`),
                    axios.get(`http://localhost:5555/api/lesson/${lessonId}`),
                    axios.get(`http://localhost:5555/api/test/${lessonId}`),
                    axios.get(`http://localhost:5555/api/answer/${lessonId}`, {
                        params: { email, testId: test._id },
                    }),
                ]);
                setLessons(resCourse.data.lessons)

                setLesson(resLesson.data);
                setTest(resTest.data);

                if (resCheckAnswer.data.isAnswered) {
                    setIsAnswered(true);
                    setSelectedVariant(resCheckAnswer.data.answer);
                    setResult(resCheckAnswer.data.isCorrect ? "Правильный ответ!" : "Неправильный ответ.");
                    setComment(resCheckAnswer.data.comment || "Комментарий отсутствует.");
                    if (!resCheckAnswer.data.isCorrect) {
                        setIncorrectVariant(resCheckAnswer.data.answer);
                    }
                }

                setLoading(true);
            } catch (err) {
                console.error("Ошибка при загрузке данных:", err.message);
            }
        };
        fetchData();
    }, [lessonId, email, test?._id]);

    const handleAnswerClick = (variantId) => {
        if (!isAnswered) {
            setSelectedVariant(variantId);
        }
    };

    const handleSubmitAnswer = async () => {
        if (!selectedVariant) {
            alert("Пожалуйста, выберите вариант ответа!");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await axios.post("http://localhost:5555/api/answer", {
                email,
                lessonId,
                testId: test._id,
                answer: selectedVariant,
            });

            const isCorrect = response.data.isCorrect;
            setResult(isCorrect ? "Правильный ответ!" : "Неправильный ответ.");
            setComment(response.data.comment || "Комментарий отсутствует.");
            setIsAnswered(true);

            if (!isCorrect) {
                setIncorrectVariant(selectedVariant);
            }
        } catch (error) {
            console.error("Ошибка при отправке ответа:", error.response?.data || error.message);
        } finally {
            setIsSubmitting(false);
            window.location.reload();
        }
    };

    const handleGoBack = () => {
        navigate(-1); 
    };

    return (
        <main className='mb-10'>
            <motion.section
                variants={formDrop}
                initial="hidden"
                animate="visible"
                className='bg-gray-900 rounded py-8 px-12'
            >
                {loading ? (
                    <>
                        <h2 className='text-center pb-6 mb-6 border-b-2 uppercase'>{lesson.title}</h2>
                        <div className=''>
                            <div className='text-center md:text-left my-6'>
                                <p className='mb-2'>Описание:</p>
                                <p className='text-gray-400 text-[0.8em]'>{lesson.description}</p>
                            </div>
                            {loading && lesson.video ? (
                                <video controls className='w-full h-96 rounded border-2 border-slate-500'>
                                    <source src={`http://localhost:5555/videos/${lesson.video}`} type="video/mp4" />
                                </video>
                            ) : (
                                <p className='text-center text-xl'>Загрузка...</p>
                            )}
                        </div>
                    </>
                ) : (
                    <p className='text-center text-xl'>Загрузка...</p>
                )}
            </motion.section>
            <motion.section
                variants={formDrop}
                initial="hidden"
                animate="visible"
                className='py-10 my-10 border-y-2 border-dashed flex flex-col gap-6'
            >
                <h3 className="text-center text-lg">Ответьте на вопрос:</h3>
                {loading && test?.question ? (
                    <div className='p-6 rounded'>
                      <div className='rounded bg-slate-900 p-8 border-2'>
                        <p className="text-md mb-4 text-gray-200">{test.question}</p>
                        <div className='flex flex-col gap-4'>
                            {test.variants.map((variant) => (
                                <Button
                                    key={variant.variant}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    onClick={() => handleAnswerClick(variant.variant)}
                                    className={`py-2 px-4 rounded border ${
                                        selectedVariant === variant.variant
                                            ? isAnswered && incorrectVariant === variant.variant
                                                ? "bg-red-500 text-white"
                                                : "bg-green-500 text-white"
                                            : "bg-gray-700 text-gray-200"
                                    }`}
                                    disabled={isAnswered}
                                >
                                    {variant.variant}
                                </Button>
                            ))}
                      </div>
                        </div>
                        <div className='flex justify-between flex-row-reverse mt-6'>
                            {isAnswered ? null : (
                                <Button
                                    type="Button"
                                    onClick={handleSubmitAnswer}
                                    disabled={isSubmitting || isAnswered}
                                >
                                    {isSubmitting ? "Отправка..." : "Ответить"}
                                </Button>
                            )}
                        </div>
                        
                        {result && (
                            <div className='mt-4 border-2 p-6 rounded bg-slate-900'>
                              <img src={aiImg} alt="star" className='size-6' />
                                <p
                                    className={`text-lg text-center ${
                                        result === "Правильный ответ!" ? "text-green-500" : "text-red-500"
                                    }`}
                                >
                                    {result}
                                </p>
                                <p className='text-gray-400 mt-2 text-center'>{comment}</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <p className='text-center text-gray-400'>Тест загружается...</p>
                )}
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
                        key={lesson._id}
                        onClick={() => {navigate(`/course/${courseId}/lesson/${lesson._id}`); window.location.reload();}}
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
    );
}
