import "./App.css";
import { motion } from "motion/react";

function App() {
  return (
    <>
      <div className="h-screen w-screen box-border flex bg-black p-3">
        <div className="flex-1 bg-white"></div>
        <motion.div
          whileHover={{
            width: 300,
            height: 100,
            borderBottomRightRadius: "32px",
            borderBottomLeftRadius: "32px",
          }}
          transition={{
            type: "spring",
            duration: 0.4,
          }}
          className="absolute left-1/2 w-50 h-9 rounded-b-2xl text-center -translate-x-1/2 bg-black notch"
        >
          hi
        </motion.div>
      </div>
    </>
  );
}

export default App;
