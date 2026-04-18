import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default function NewProductPage() {
  async function createProduct(formData: FormData) {
    "use server";

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);

    await prisma.product.create({
      data: {
        name,
        description,
        price,
      },
    });

    redirect("/admin");
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Add Product</h1>

      <form action={createProduct} className="mt-5 space-y-4">
        <input
          name="name"
          placeholder="Product name"
          className="border p-2 w-full"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          className="border p-2 w-full"
          required
        />

        <input
          name="price"
          type="number"
          step="0.01"
          placeholder="Price"
          className="border p-2 w-full"
          required
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Save
        </button>
      </form>
    </div>
  );
}