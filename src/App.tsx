import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);

  const [sizes, setSizes] = useState([{ size: "", stock: 0 }]);

  const handleForm = (e) => {
    e.preventDefault();
    console.log({
      title,
      price,
      description,
      sizes,
    });
  };

  const handleAddSize = () => {
    setSizes([...sizes, { size: "", stock: 0 }]);
  };
console.log("rerender")
  const handleSizeChange = (index, field, value) => {
    const updatedSizes = [...sizes];
    updatedSizes[index][field] = value;
    setSizes(updatedSizes);
  };
  const handleDeleteSize = (index) => {
    const updatedSizes = sizes.filter((_, i) => i !== index);
    setSizes(updatedSizes);
  };

  console.log("re render")
  return (
    <section className="flex flex-col items-center justify-center min-h-screen">
      <div className="bg-gray-100 w-[35rem] mx-auto p-6 rounded-2xl ">
        <h2 className="text-2xl font-bold text-center">Product Form</h2>
        <form className="space-y-4" onSubmit={handleForm}>
          {/* title */}
          <div>
            <label className="text-sm font-medium">Name:</label>
            <input
              type="text"
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* sizes */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-medium">Sizes:</span>
              <button
                type="button"
                onClick={handleAddSize}
                className="bg-sky-500 text-white px-2 py-1 rounded-md"
              >
                Add Size
              </button>
            </div>

            {sizes.map((item, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Size"
                  className="input"
                  value={item.size}
                  onChange={(e) =>
                    handleSizeChange(index, "size", e.target.value)
                  }
                />
                <input
                  type="number"
                  placeholder="Stock"
                  className="input"
                  value={item.stock}
                  onChange={(e) =>
                    handleSizeChange(index, "stock", Number(e.target.value))
                  }
                />
                <button
                  onClick={() => handleDeleteSize(index)}
                  type="button"
                  className="  text-red-500 text-xl bg-red-800/20 h-6 w-12 flex
                   items-center justify-center flex-col rounded "
                >
                  <span>x</span>
                </button>
              </div>
            ))}
          </div>

          {/* price */}
          <div>
            <label className="text-sm font-medium">Price:</label>
            <input
              type="number"
              className="input"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>

          {/* description */}
          <div>
            <label className="text-sm font-medium">Description:</label>
            <textarea
              className="input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* submit */}
          <button
            className="bg-gradient-to-br w-full to-sky-500 from-purple-800 text-white p-2 rounded-md
          hover:bg-gradient-to-bl duration-200 transition font-medium"
          >
            Add Product
          </button>
        </form>
      </div>
    </section>
  );
};

export default App;
