import { createFileRoute } from '@tanstack/react-router';
import { Scene } from '../components/three/Scene';

function Home() {
  return <Scene />;
}

export const Route = createFileRoute('/')(({
  component: Home,
}));
