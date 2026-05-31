"use client"; 
import { getCookie } from "@/lib/server/cookies";
import { useState } from "react";

const AddProductPage = () => {
    const [namaProduct, setNamaProduct] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [harga, setHarga] = useState(0);
    const [stok, setStok] = useState(0);
    const [image, setImage] = useState<File | null>(null);
  const handlesubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const formData = new FormData();
      formData.append('nama_barang', namaProduct);
      formData.append('deskripsi', deskripsi);
      formData.append('harga', harga.toString());
      formData.append('stok', stok.toString());
      formData.append('image', image as Blob);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/insertbarang`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${await getCookie('token')}`,
        },
      })
      const data = await res.json();
      console.log(data);
      if (!data.status) throw new Error(data.message);
      alert('Product added successfully');
  }

  return (
    <div className="container mx-auto py-8">

      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
    <form onSubmit={handlesubmit}>
       <div className="flex flex-col gap-2">
         <label>Nama Product:</label>
         <input type="text" name="namaProduct" value={namaProduct} onChange={(e) => setNamaProduct(e.target.value)} className="border p-2 w-full" />
       </div>
       <div className="flex flex-col gap-2">
         <label>Deskripsi:</label>
         <input type="text" name="deskripsi" value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} className="border p-2 w-full" />
       </div>
        <div className="flex flex-col gap-2">
         <label>Harga:</label>
         <input type="number" name="harga" value={harga} onChange={(e) => setHarga(Number(e.target.value))} className="border p-2 w-full" />
       </div>
        <div className="flex flex-col gap-2">
         <label>Stok:</label>
         <input type="number" name="stok" value={stok} onChange={(e) => setStok(Number(e.target.value))} className="border p-2 w-full" />
       </div>
       <div className="flex flex-col gap-2">
         <label>Image:</label>
         <input type="file" name="image" onChange={(e) => setImage(e.target.files?.[0] || null)} className="border p-2 w-full" />
       </div>
         <button type="submit" className="bg-blue-500 text-white px-4 py-2 mt-4">Add Product</button>
    </form>
      {/* Add product form goes here */}
    </div>
    );
};

export default AddProductPage;