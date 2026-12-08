import Main from '@/components/Main'
import HomeStructuredData from '@/components/HomeStructuredData'
import { createHomeMetadata, getHomeLocale } from '@/content/home-locales'

const content = getHomeLocale("master");

export const metadata = createHomeMetadata(content);

export default function HomePage() {
  return (
    <main className="w-full overflow-x-clip">
      <HomeStructuredData content={content} />
      <Main content={content} />
    </main>
  )
}
