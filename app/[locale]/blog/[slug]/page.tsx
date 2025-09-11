import axios from "axios";
import { Metadata } from "next";
import Image from "next/image";

// ===================
// Types
// ===================
interface BlockText {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  code?: boolean;
}

interface BlockBase {
  type: string;
  children?: BlockType[];
}

interface HeadingBlock extends BlockBase {
  type: "heading";
  tag: "h1" | "h2" | "h3" | "h4";
}

interface ParagraphBlock extends BlockBase {
  type: "paragraph";
}

interface LinkBlock extends BlockBase {
  type: "link";
  url: string;
}

interface ImageBlock extends BlockBase {
  type: "image";
  src: string;
  alt?: string;
}

interface ListBlock extends BlockBase {
  type: "ul" | "ol" | "li";
}

interface BlockquoteBlock extends BlockBase {
  type: "blockquote";
}

type BlockType =
  | BlockText
  | HeadingBlock
  | ParagraphBlock
  | LinkBlock
  | ImageBlock
  | ListBlock
  | BlockquoteBlock;

// ===================
// Metadata
// ===================
export async function generateMetadata({
  params,
}: {
  params:{ locale: string; slug: string };
}): Promise<Metadata> {
  const { slug, locale } = params;

  const fetchData = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/posts`,
    {
      params: { where: { slug: { equals: slug } }, locale },
    }
  );

  const post = fetchData.data.docs[0];

  if (!post) {
    return {
      title: "Not Found",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

  return {
    title: post.title || post.metaTitle,
    description: post.metaDescription || post.content?.slice(0, 150),
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.content?.slice(0, 150),
      url: `${baseUrl}/${params.locale}/blog/${post.slug}`,
      type: "article",
      images: post.image
        ? [
            {
              url: `${process.env.NEXT_PUBLIC_API_URL}${post.image.url}`,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [],
    },
    robots: {
      index: true,
      follow: true,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.content?.slice(0, 150),
      images: post.image
        ? [`${process.env.NEXT_PUBLIC_API_URL}${post.image.url}`]
        : [],
    },
  };
}

// ===================
// Render Blocks
// ===================
function renderBlock(block: BlockType): string {
  if (!block) return "";

  // ✅ Text node
  if ("text" in block) {
    let text = block.text;
    if (block.bold) text = `<strong>${text}</strong>`;
    if (block.italic) text = `<em>${text}</em>`;
    if (block.underline) text = `<u>${text}</u>`;
    if (block.code) text = `<code>${text}</code>`;
    return text;
  }

  // ✅ Paragraph
  if (block.type === "paragraph") {
    const content = block.children?.map(renderBlock).join("") || "";
    return `<p class="text-lg mb-6 text-[#cbd2e1]">${content}</p>`;
  }

  // ✅ Headings
  if (block.type === "heading") {
    const content = block.children?.map(renderBlock).join("") || "";
    switch (block.tag) {
      case "h1":
        return `<h1 class="text-5xl font-bold mb-4">${content}</h1>`;
      case "h2":
        return `<h2 class="text-4xl font-semibold mb-4">${content}</h2>`;
      case "h3":
        return `<h3 class="text-3xl font-semibold mb-4">${content}</h3>`;
      case "h4":
        return `<h4 class="text-2xl font-semibold mb-4">${content}</h4>`;
      default:
        return content;
    }
  }

  // ✅ Link
  if (block.type === "link") {
    const content = block.children?.map(renderBlock).join("") || "";
    return `<a href="${block.url}" class="text-blue-500 hover:underline">${content}</a>`;
  }

  // ✅ Image
  if (block.type === "image") {
    return `<img src="${block.src}" alt="${block.alt || ""}" class="rounded-lg mb-6 w-full" />`;
  }

  // ✅ Lists
  if (block.type === "ul") {
    const content = block.children?.map(renderBlock).join("") || "";
    return `<ul class="list-disc ml-6 mb-6">${content}</ul>`;
  }
  if (block.type === "ol") {
    const content = block.children?.map(renderBlock).join("") || "";
    return `<ol class="list-decimal ml-6 mb-6">${content}</ol>`;
  }
  if (block.type === "li") {
    const content = block.children?.map(renderBlock).join("") || "";
    return `<li>${content}</li>`;
  }

  // ✅ Blockquote
  if (block.type === "blockquote") {
    const content = block.children?.map(renderBlock).join("") || "";
    return `<blockquote class="border-l-4 border-gray-500 pl-4 italic mb-6">${content}</blockquote>`;
  }

  // ✅ Fallback
  if (block.children) {
    return block.children.map(renderBlock).join("");
  }

  return "";
}

// ===================
// Blog Post Page
// ===================
export default async function BlogPost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await  params;

  // Fetch post
  const fetchData = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/posts`,
    {
      params: { where: { slug: { equals: slug } }, locale },
    }
  );

  const post = fetchData.data.docs[0];

  if (!post) {
    return <div className="container mx-auto py-10">Post not found</div>;
  }

  // Convert rich-text content
  const htmlContent: string =
    post.content?.root?.children?.map(renderBlock).join("") || "";

  return (
    <div
      className="py-10 bg-no-repeat "
      style={{
        backgroundImage:
          "url(https://www.zert.com/images/footerPurpleCircleMobile.svg), url(https://www.zert.com/images/footerBlueCircleMobile.svg)",
        backgroundPosition: "40% -4%, 60% -4%",
      }}
    >
      <div className="flex flex-col justify-center text-center items-center">
        <div className="flex items-center justify-around gap-10 container my-10">
          <a href={`/${locale}/blog`}>
            <p className="text-lg text-[#cbd2e1]">← Back to blog</p>
          </a>

          {post.publishedAt && (
            <p className="text-lg font-semibold uppercase text-[#cbd2e1] mb-6">
              {new Date(post.publishedAt).toLocaleDateString(locale, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}
        </div>

        <h1 className=" text-4xl w-[60%] leading-15  font-bold mb-4 text-white md:text-7xl md:leading-20">
          {post.title}
        </h1>
      </div>

      <div className="container mx-auto p-30 flex flex-col items-center">
        {/* Category Badge */}
        <div className="left-7 mb-10 flex flex-wrap gap-4">
          <div
            className="py-2 px-4 rounded-full text-sm text-white font-semibold tracking-[0.28px] uppercase"
            style={{ backgroundColor: "rgb(255, 174, 76)" }}
          >
            Articles
          </div>
        </div>

        {/* Featured Image */}
        {post.image && (
          <Image
            src={post.image.cloudinaryUrl||post.image.url}
            alt={post.title}
            className="rounded-3xl mb-6 md:w-full  md:h-[550px] w-[939px] object-cover"
            width={1200}
            height={630}
          />
        )}

        {/* Rich-text content */}
        <div className="w-[70%] flex flex-col justify-center items-center">
          <div
            className="prose prose-lg max-w-none prose-invert text-white"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
      </div>
    </div>
  );
}
