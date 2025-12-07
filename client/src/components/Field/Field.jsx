import { useState } from "react";
import { motion } from "framer-motion"
import { elemDrop } from "../../animation/animation"
import PropTypes from "prop-types"

function Field({ label, type, ...props }) {
  const [isVisible, setIsVisible] = useState(type);

  const Visible = () => {
    setIsVisible("text")
  };
  
  const Hide = () => {
    setIsVisible("password");
  }

  
    return (
    <motion.div 
    className="flex flex-col bg-transparent border-b-2"
    variants={elemDrop}
    initial="hidden"
    animate="visible">
        <label>{label}</label>
        <div className={`flex justify-between items-center`}>
            <input type={isVisible} autoCorrect="off" autoComplete="off" {...props} className="bg-transparent w-full py-4 text-sm placeholder:opacity-45 placeholder:text-sm focus:ring-0 focus:outline-none active:ring-0 focus:ring-white"/>
            {type && isVisible == "password" ? (
                <button type="Button" onClick={Visible} className='text-xs'>Показать</button>
            ) : null }
            {type != isVisible ? (
                <button type="Button" onClick={Hide} className='text-xs'>Скрыть</button>
            ) : null }
            
        </div>
        
    </motion.div>
  )
}

Field.propTypes = {
    label: PropTypes.node,
    type: PropTypes.node.isRequired,
};

export default Field;
