// import { FormProvider } from "react-hook-form";
// import useAddPrduct from "./hooks/useAddProduct";
// import Variants from "./components/variants/Variants";
// import BasicInfo from "./components/Basic";
// import { Data, Steps } from "../constants";
// import { useState } from "react";
// import { ArrowLeft, ArrowRight } from "lucide-react";
// export default function App() {
//   const { method, onSubmit } = useAddPrduct();
//   const [step, setStep] = useState(0);
//   const handleNext = async () => {
//     const isValid = await method.trigger(Data[step]);
//     if (isValid) {
//       setStep((prev) => prev + 1);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center relative overflow bg-gradient-grid">
//       <div className="absolute w-40 h-40 right-8 bottom-5 bg-sky-600 blur-[90px]" />
//       <div className="absolute w-40 h-40 left-8 top-5 bg-purple-600 blur-[90px]" />

//       {/* form */}
//       <div
//         className="relative z-10 bg-gradient-to-tl to-indigo-50 to-65% from-sky-700/90
//           p-8 rounded-2xl w-full max-w-xl"
//       >
//         <div className="relative flex justify-between w-60  mx-auto items-center mb-6 ">
//           <div
//             className={`absolute h-1  ${
//               step === 1 ? "w-full" : "w-0"
//             } bg-amber-300`}
//           />
//           {Steps.map((item) => (
//             <div
//               key={item.id}
//               className="w-8 h-8 rounded-full relative bg-sky-400 text-white
//     flex items-center justify-center font-medium"
//             >
//               {item.id <= step ? "✓" : item.id}
//             </div>
//           ))}
//         </div>
//         <h2 className="text-2xl font-bold mb-6 text-center text-slate-800 ">
//           Product Form
//         </h2>
//         <FormProvider {...method}>
//           <form className="space-y-4" onSubmit={method.handleSubmit(onSubmit)}>
//             {step === 0 && <BasicInfo />}
//             {step === 1 && <Variants />}
//           </form>
//           <div className="flex items-center justify-between">
//             <button
//               disabled={step === 0}
//               onClick={() => setStep((prev) => prev - 1)}
//               className={`btn flex items-center gap-2 `}
//             >
//               <ArrowLeft size={16} />
//               <span>Previuos</span>
//             </button>
//             {step < Steps.length - 1 ? (
//               <button
//                 type="button"
//                 onClick={handleNext}
//                 className="btn flex items-center gap-2"
//               >
//                 <span>Next</span>
//                 <ArrowRight size={16} />
//               </button>
//             ) : (
//               <button type="submit" className="btn flex items-center gap-2">
//                 Submit
//               </button>
//             )}
//           </div>
//         </FormProvider>
//       </div>
//     </div>
//   );
// }
