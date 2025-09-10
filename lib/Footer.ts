// lib/getFooter.ts
import axios from "axios";

export async function getFooter(locale: string) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/globals/footer?locale=${locale}`
  );
  
  return res.data;
}
