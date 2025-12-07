import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import courseIcon from "../../assets/icons/courses.png";
import mainIcon from "../../assets/icons/main.png";
import starIcon from "../../assets/icons/star.png";
import ceritificateIcon from "../../assets/icons/certificate.png";
import Button from "../Button/Button";
import { motion } from "framer-motion";
import { useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { elemDrop, formDrop } from "../../animation/animation";
import { useDispatch, useSelector } from "react-redux";
import avatarImg from "../../assets/img/avatar.webp";
import { logout } from "../../features/user";

export default function Menu() {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1000px)");
  let navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev); 
  const toggleUserMenu = () => setIsUserMenuOpen((prev) => !prev); 

  const menuItems = [
    { text: "Главная", icon: mainIcon, link: "/" },
    { text: "Курсы", icon: courseIcon, link: "/courses" },
    { text: "Мои курсы", icon: ceritificateIcon, link: "/certificates" },
  ];

  const handleLogout = () => {
    dispatch(logout()); 
    navigate("/"); 
    toggleMenu();
    setIsUserMenuOpen(false);
    window.location.reload();
  };

  return (
    <>
      <motion.div
        variants={formDrop}
        initial="hidden"
        animate="visible"
        className="absolute bg-gray-900 border-b-2 border-white w-full py-6 z-50"
      >
        <div className="mx-auto w-full md:px-auto md:w-3/4 px-10 md:px-0 flex justify-between items-center">
          {/* Логотип */}
          <label className="flex items-start">
            <motion.h2
              variants={elemDrop}
              initial="hidden"
              animate="visible"
              className="text-blue-400"
            >
              TrainyAi
            </motion.h2>
            <img src={starIcon} alt="ai" />
          </label>

          {/* Мобильное меню */}
          {isMobile ? (
            <>
              <Button className="text-xs" onClick={toggleMenu}>
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </Button>
              {isMenuOpen && (
                <motion.div
                  variants={elemDrop}
                  initial="hidden"
                  animate="visible"
                  className="absolute top-full left-0 w-full bg-slate-900 text-white shadow-lg"
                >
                  {menuItems.map((item, index) => (
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      key={index}
                      className="border-y border-gray-700 p-4 text-center"
                    >
                    {menuItems.link === "/certificates" && menuItems.link === "/certificates" || !user ? (
                    <Link
                        to={item.link}
                        className="flex justify-center items-center gap-2 hover:text-blue-400 transition"
                        onClick={toggleMenu}
                      >
                        <img src={item.icon} alt={item.text} width={20} />
                        {item.text}
                      </Link>
                    ) : (
                    <Link
                        to={item.link}
                        className="flex justify-center items-center gap-2 hover:text-blue-400 transition"
                        onClick={toggleMenu}
                      >
                        <img src={item.icon} alt={item.text} width={20} />
                        {item.text}
                      </Link>
                    )}
                    </motion.div>
                  ))}
                  {!user ? (
                    <div className="p-4 text-center">
                      <Button
                        className="text-xs"
                        onClick={() => {
                          toggleMenu();
                          navigate("/login");
                        }}
                      >
                        Войти
                      </Button>
                    </div>
                  ) : (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      onClick={toggleUserMenu}
                      className="flex flex-col lg:flex-row justify-center items-center cursor-pointer gap-2 p-4"
                    >
                        <div className="flex flex-col gap-2 w-full lg:w-auto">
                          <Button
                            className="w-full text-center px-4 py-2 hover:bg-gray-700"
                            onClick={() => {
                              navigate("/profile");
                              toggleMenu();
                              toggleUserMenu();
                            }}
                          >
                            Профиль
                          </Button>
                          <Button
                            className="w-full text-center px-4 py-2 hover:bg-gray-700"
                            onClick={handleLogout}
                          >
                            Выйти
                          </Button>
                        </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </>
          ) : (
            /* Десктопное меню */
            <>
              <motion.nav
                variants={elemDrop}
                initial="hidden"
                animate="visible"
                className="flex justify-between items-end gap-12"
              >
                {menuItems.map((item, index) => (
                  <motion.label
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {menuItems.link === "/certificates" && menuItems.link === "/certificates" && !user ? (
                    <Link
                      className="cursor-pointer text-xs hover:text-blue-400 duration-300 ease"
                      to={item.link}
                    >
                      <span className="flex items-end gap-1">
                        <img src={item.icon} alt={item.text} />
                        {item.text}
                      </span>
                    </Link>

                    ) : (
                    <Link
                      className="cursor-pointer text-xs hover:text-blue-400 duration-300 ease"
                      to={item.link}
                    >
                      <span className="flex items-end gap-1">
                        <img src={item.icon} alt={item.text} />
                        {item.text}
                      </span>
                    </Link>
                    )}
                  </motion.label>
                ))}
              </motion.nav>

              <div className="relative">
                {user ? (
                  <>
                    <motion.div
                      onClick={toggleUserMenu}
                      className="flex justify-center items-center cursor-pointer gap-2"
                    >
                      <img
                        src={user.image ? `http://localhost:5555/images/${user.image}` : avatarImg}
                        alt="avatar"
                        className="border-2 size-10"
                      />
                      <div>
                        <p>{user.firstname}</p>
                        <p className="text-sm text-gray-300">{user.coins}#</p>
                      </div>
                      {isUserMenuOpen && (
                        <div className="absolute top-full w-64 p-4 mt-2 right-0 bg-gray-800 text-white shadow-lg rounded-md flex flex-col">
                          <Button
                            className="w-full text-left px-4 py-2 hover:bg-gray-700"
                            onClick={() => {
                              navigate("/profile");
                              toggleMenu();
                              // toggleUserMenu();
                            }}
                          >
                            Профиль
                          </Button>
                          <Button
                            className="w-full text-left px-4 py-2 hover:bg-gray-700"
                            onClick={handleLogout}
                          >
                            Выйти
                          </Button>
                        </div>
                      )}
                    </motion.div>
                  </>
                ) : (
                  <Button
                    className="text-xs"
                    onClick={() => {
                      navigate("/login");
                    }}
                  >
                    Войти
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
      <div className="pt-40"></div>
    </>
  );
}

