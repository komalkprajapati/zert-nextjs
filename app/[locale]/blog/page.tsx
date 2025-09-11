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
    <div className="px-4 sm:px-6 lg:px-12 py-10 bg-[#0a0d14]">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-6 lg:gap-10 max-w-[1400px] mx-auto">
        {posts.map((post: Post) => (
          <Link
            key={post.id}
            href={`/${locale}/blog/${post.slug}`}
            className="flex flex-col rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            {/* Image Section */}
            <div className="relative">
              <div className="h-[200px] sm:h-[260px] lg:h-[320px] w-full">
                {post.image ? (
                  <Image
                    src={post.image.cloudinaryUrl || post.image.url}
                    alt={post.title || "Blog image"}
                    className="w-full h-full object-cover"
                    width={800}
                    height={500}
                  />
                ) : (
                  <div className="w-full h-full bg-neutral-700" />
                )}
              </div>
              {/* Category Badge */}
              <div className="absolute left-4 sm:left-6 top-6 flex flex-wrap gap-2">
                <div className="py-1.5 px-3 rounded-full text-xs sm:text-sm text-white font-semibold uppercase bg-orange-400">
                  Articles
                </div>
              </div>
            </div>

            {/* Text Section */}
            <div className="py-5 sm:py-6 px-5 sm:px-7 lg:px-8 flex flex-col flex-1 bg-neutral-800 border border-[#94A0B8CC] rounded-2xl rounded-t-none">
              <span className="text-xs sm:text-sm text-neutral-400 font-semibold uppercase">
                {post.publishedAt &&
                  new Date(post.publishedAt).toLocaleDateString(locale, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
              </span>
              <h4 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-semibold text-neutral-200 leading-snug mt-3">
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