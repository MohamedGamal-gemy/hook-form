import { useFormContext } from "react-hook-form";
import { ProductFormData } from "../../schemas/product.schema";
import { Category, Subcategory } from "../../../constants";
import Selector from "./Selector";
import FiledData from "./FiledData";
import { ArrowRight } from "lucide-react";
import ButtonNext from "../../ui/ButtonNext";

const BasicInfo = () => {
  const {
    formState: { errors },
  } = useFormContext<ProductFormData>();
  const { title, price, description } = errors;

  return (
    <div className="space-y-2">
      <div className="flex gap-4">
        <FiledData name={"title"} error={title} />
        <FiledData name={"price"} type="number" error={price} />
      </div>
      <FiledData name={"description"} type="textarea" error={description} />
      <div className="flex  gap-4"></div>
      <div className="flex gap-4">
        <Selector option={Category} name={"category"} />
        <Selector option={Subcategory} name={"subcategory"} />
      </div>
    </div>
  );
};

export default BasicInfo;
