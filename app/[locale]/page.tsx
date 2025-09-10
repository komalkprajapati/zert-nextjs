import axios from "axios";
import RenderBlock from "@/utils/RenderBlock";

export default async function Home({ params }: {params:  Promise<{ locale: string }>}) {
   const { locale } = await params; 
     console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
  const fetchData = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/pages`,{
    params: {
      where: { slug: { equals: "home" } },
      locale: locale, 
    },
  })
  const page =  await fetchData.data.docs?.[0]
  console.log(page)

  return (
 <div>
    <RenderBlock layout={page.layout} />
 </div>
  );
}
