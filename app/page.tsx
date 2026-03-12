import { HomeShell } from '@/components/home-shell';
import { fetchAllGames } from '@/lib/espn';

export const revalidate = 30;

export default async function HomePage() {
  const games = await fetchAllGames();
  return <HomeShell games={games} />;
}
