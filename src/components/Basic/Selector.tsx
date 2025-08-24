import { useFormContext } from "react-hook-form";
import { ProductFormData } from "../../schemas/product.schema";

const Selector = ({ option, name }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductFormData>();
  return (
    <div className="flex-1">
      <label className=" block text-sm font-medium text-slate-700 ">
        {name}
      </label>

      <select {...register(name)} className="input " defaultValue={""}>
        <option value="" disabled>
          {`Select ${name.replace(/./, (c) => c.toUpperCase())}`}
        </option>
        {option.map((sub, i) => (
          <option value={sub} key={i}>
            {sub}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p className="text-red-500 mt-1">{errors[name].message}</p>
      )}
    </div>
  );
};

export default Selector;
