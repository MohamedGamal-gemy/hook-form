import { ArrowRight } from "lucide-react";

const ButtonNext = ({ setStep }) => {
  return (
    <button
      onClick={setStep}
      type="button"
      className="bg-gradient-to-br to-blue-600 from-sky-400 flex items-center justify-self-end  gap-2 mt-5
        hover:bg-gradient-to-bl duration-200 transition  p-2 rounded font-medium text-white"
    >
      <span>Next</span>
      <ArrowRight size={18} />
    </button>
  );
};

export default ButtonNext;
