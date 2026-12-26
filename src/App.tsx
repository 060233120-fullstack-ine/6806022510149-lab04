// App: ขอรายการจาก API แล้วแสดงผล
//
// CP1 ดึงด้วย fetch + useEffect
//   - state 3 ตัว: items, loading (เริ่มที่ true), error (เริ่มที่ "")
//   - useEffect เรียก getItems() จาก ./api
//   - กำลังโหลด: <p>กำลังโหลด...</p>
//   - ผิดพลาด: <p role="alert">ข้อความ</p>
//   - สำเร็จ: บรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" และ <EquipmentList items={items} />
//     นับที่ว่างด้วย listAvailable(items) จาก ./domain/borrowRules
//
// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })
//
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx

import { useEffect, useState } from "react";
import type { Equipment } from "./types";

import { getItems } from "./api";
import { listAvailable } from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";
import { useQuery } from "@tanstack/react-query";
import { AddForm } from "./components/AddForm";
export default function App() {

  
//  const FetchItems = async () => {
//   const res = await fetch("/api/items"); // 1. เติม / (GET เป็นค่าเริ่มต้นอยู่แล้ว)
//   console.log("res =>", res);            // จะเห็น Response { status: 200, ok: true, ... }

//   const data = await res.json();         // 2. ใส่ await เพื่อรอแปลงเป็น JSON
//   console.log("data =>", data);          // จะเห็น array ของอุปกรณ์จริง
// };

// FetchItems();
// const [items,setItems] = useState<Equipment[]>([]);
// const [loading,setLoading] = useState(true);
// const [error,setError] = useState("");

// useEffect(() => {
//   let ignore = false;
//   async function load() {
//     try{
//       const data = await getItems();
//       if (!ignore) setItems(data);
//     }
//     catch (err){
//       if (!ignore && err instanceof Error) setError(err.message); 
//     }
//     finally{
//       if (!ignore) setLoading(false);
//     }
//   }
//   load();
//   return () => {ignore = true; };
// },[]);


// if (loading) return <p>กำลังโหลด...</p>;
// if (error) return <p role="alert">{error}</p>




// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })
//
const {data,isPending,isError,error} = useQuery({
  queryKey: ["items"],
  queryFn: getItems,
});
if (isPending)  return <p>กำลังโหลด...</p>;
if (isError) return <p role="alert">{error.message}</p>;
const availableCount = listAvailable(data).length;




  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <AddForm />
      <p>มีอุปกรณ์ {data.length} รายการ · ว่าง {availableCount}</p>
      <EquipmentList items={data}/>
    </main>
  );
}
