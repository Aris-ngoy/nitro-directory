import HomeScene from '~/scenes/HomeScene';
import LandingScene from '~/scenes/LandingScene';

export default function Home() {
  return process.env.NODE_ENV === 'development' ? <HomeScene /> : <LandingScene />;
}
