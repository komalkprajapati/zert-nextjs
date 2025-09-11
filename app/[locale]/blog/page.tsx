import axios from "axios";
import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";


interface Post {
  id: number,
  slug: string,
  image: {url:string, cloudinaryUrl : string;},
  title: string,
  publishedAt: string
}

export default async function Blog({ params }:{params:  Promise<{ locale: string }>}) {
  const { locale } = await params;

  const fetchData = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/posts`, {
    params: { locale },
  });

  const posts = fetchData.data.docs;

  return (
    <div className="p-30  bg-[#0a0d14]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] max-w-[650px] lg:max-w-full mx-auto lg:mx-0">
        {posts.map((post: Post) => (
          <Link
            key={post.id}
            href={`/${locale}/blog/${post.slug}`}
            className="flex flex-col rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            {/* Image Section */}
            <div className="relative max-h-[354px] min-h-[100px] bg-neutral200">
              <div className="h-[240px] lg:h-[354px] w-full">
                {post.image && (
                  <Image
                    src={post.image.cloudinaryUrl||post.image.url}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    width={200}
                    height={200}
                  />
                )}
              </div>
              {/* Category Badge */}
              <div className="absolute left-7 sm:left-10 top-[34px] flex flex-wrap gap-4">
                <div
                  className="py-2 px-4 rounded-full text-sm text-white font-semibold tracking-[0.28px] uppercase"
                  style={{ backgroundColor: "rgb(255, 174, 76)" }}
                >
                  Articles
                </div>
              </div>
            </div>

            {/* Text Section */}
            <div className="py-6 lg:py-8 px-7 lg:px-15 flex flex-col flex-1 basis-0 bg-neutral-800 border border-[#94A0B8CC] rounded-2xl rounded-t-none">
              <span className="text-md  text-neutral-400 font-semibold tracking-[0.24px] uppercase block">
                {post.publishedAt &&
                  new Date(post.publishedAt).toLocaleDateString(locale, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
              </span>
              <h4 className="text-3xl lg:text-30 font-semibold text-neutral-200 leading-[133%] mt-4">
                {post.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


export const metadata: Metadata = {
  title: "Blog",
  description: "This is blog ",
  icons: {
    icon:'/favicon.ico  '
  },
};;