import { Route, Routes } from "react-router-dom"
import Register from "./pages/Register/Register"
import Main from "./pages/Main/Main"
import Login from "./pages/Login/Login"
import Menu from "./components/Menu/Menu"
import Courses from "./pages/Courses/Courses"
import Course from "./pages/Course/Course"
import Lesson from "./pages/Lesson/Lesson"
import Profile from "./pages/Profile/Profile";
import Sertificates from "./pages/Sertificates/Sertificates";
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import { getCurrentUser } from "./features/user"

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [])

  return (
    <>
    <Menu/>
    <div className="mx-auto w-full px-10 md:px-0 md:w-3/4">
    <Routes>
      <Route path="/" element={<Main/>} />
      <Route path="/courses" element={<Courses/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/course/:courseId" element={<Course/>} />
      <Route path="/course/:courseId/lesson/:lessonId" element={<Lesson/>} />
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/certificates" element={<Sertificates/>} />
    </Routes>
    </div>
    </>
  )
}

export default App
