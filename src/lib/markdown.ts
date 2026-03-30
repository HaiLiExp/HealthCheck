import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentDirectory = path.join(process.cwd(), "content");

export interface MarkdownContent {
  frontmatter: Record<string, unknown>;
  content: string;
  htmlContent: string;
}

export async function getMarkdownContent(
  section: string,
  filename: string = `${section}.md`
): Promise<MarkdownContent> {
  const filePath = path.join(contentDirectory, section, filename);
  const fileContents = fs.readFileSync(filePath, "utf8");

  const { data: frontmatter, content } = matter(fileContents);

  const processedContent = await remark().use(html).process(content);
  const htmlContent = processedContent.toString();

  return {
    frontmatter,
    content,
    htmlContent,
  };
}

export function getContentImages(section: string): string[] {
  const sectionDir = path.join(contentDirectory, section);
  if (!fs.existsSync(sectionDir)) return [];

  return fs
    .readdirSync(sectionDir)
    .filter((file) => /\.(png|jpg|jpeg|gif|webp|svg)$/i.test(file))
    .map((file) => `/content/${section}/${file}`);
}
