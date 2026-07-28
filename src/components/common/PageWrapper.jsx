import { motion } from "framer-motion";
import {
    pageVariants,
    pageTransition,
} from "../../animations/pageVariants";

function PageWrapper({ children }) {

    return (

        <motion.div

            variants={pageVariants}

            initial="initial"

            animate="animate"

            exit="exit"

            transition={pageTransition}

            className="w-full"

        >

            {children}

        </motion.div>

    );

}

export default PageWrapper;