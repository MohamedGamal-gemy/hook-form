import { useFieldArray, useFormContext } from "react-hook-form";
import { ProductFormData } from "../schemas/product.schema";

const ImagesOfVariants = ({ variantIndx }) => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductFormData>();
  const { fields } = useFieldArray({
    name: `variants.${variantIndx}.images`,
    control,
  });
  return (
    <div>
      <input
        type="file"
        className="input"
        {...register(`variants.${variantIndx}.images`)}
      />
    </div>
  );
};

export default ImagesOfVariants;
