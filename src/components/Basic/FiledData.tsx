import { useFormContext } from "react-hook-form";

const FiledData = ({ name, type = "text", error }) => {
  const { register } = useFormContext();
  return (
    <div className="flex-1">
      <div className=" text-gray-100 ">
        <label className=" block text-sm font-medium text-slate-700 ">
          {name}
        </label>
        {type === "textarea" ? (
          <textarea rows={4} className="input" {...register(name)} />
        ) : (
          <input
            {...register(name, {
              valueAsNumber: type === "number" ? true : false,
            })}
            type={type}
            className="input"
          />
        )}
      </div>
      {error && <p className="text-red-500 mt-1">{error?.message}</p>}
    </div>
  );
};

export default FiledData;
