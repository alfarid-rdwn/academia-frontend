import { motion } from "framer-motion";

function AnimatedCard({

    children,

    className = "",

    delay = 0,

}) {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
                amount: 0.2,
            }}

            whileHover={{
                y: -6,
                scale: 1.01,
            }}

            transition={{
                duration: 0.35,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}

            className={`
                bg-white
                rounded-[32px]
                border
                border-slate-100
                shadow-sm
                hover:shadow-xl
                ${className}
            `}

        >

            {children}

        </motion.div>

    );

}

export default AnimatedCard;