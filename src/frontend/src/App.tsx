import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { MusicProvider } from './components/music/MusicProvider';
import SiteLayout from './components/site/SiteLayout';
import IntroPage from './pages/IntroPage';
import StoryPage from './pages/StoryPage';
import LetterPage from './pages/LetterPage';
import MemesPage from './pages/MemesPage';
import ProposalPage from './pages/ProposalPage';
import ResponsePage from './pages/ResponsePage';
import ResponsesViewerPage from './pages/ResponsesViewerPage';

const rootRoute = createRootRoute({
  component: SiteLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IntroPage,
});

const storyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/story',
  component: StoryPage,
});

const letterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/letter',
  component: LetterPage,
});

const memesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/memes',
  component: MemesPage,
});

const proposalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/proposal',
  component: ProposalPage,
});

const responseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/response',
  component: ResponsePage,
});

const viewerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/responses',
  component: ResponsesViewerPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  storyRoute,
  letterRoute,
  memesRoute,
  proposalRoute,
  responseRoute,
  viewerRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <MusicProvider>
      <RouterProvider router={router} />
    </MusicProvider>
  );
}
