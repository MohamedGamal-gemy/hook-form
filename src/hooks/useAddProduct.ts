import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ProductFormData, productSchema } from "../schemas/product.schema";

const useAddProduct = () => {
  const method = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      price: 0,
      variants: [
        {
          color: { name: "", value: "" },
          sizes: [{ size: "M", stock: 1 }],
          images: [],
        },
      ],
    },
    mode: "onChange",
  });
  const onSubmit = (data: ProductFormData) => {
    console.log(data);
  };
  return { method, onSubmit };
};

export default useAddProduct;
