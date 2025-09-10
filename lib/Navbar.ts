// lib/getNavbar.ts
import axios from "axios";

export async function getNavbar(locale: string) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/globals/navbar?locale=${locale}`
  );
  
  return res.data;
}
