// import { useState } from 'react'
import { motion } from "framer-motion"
import PropTypes from "prop-types"
import { elemDrop } from "../../animation/animation"

export default function Button({ children, className, type, ...props }) {
  return (
    <motion.div
    whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}
    variants={elemDrop}
    initial="hidden"
    animate="visible"
    >
        <button type={type} {...props} className={`${className} w-full hover:bg-white hover:text-blue-400 duration-300 p-4 border-2`}>{children}</button>
    </motion.div>
  )
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.node,
    type: PropTypes.node.isRequired
}
