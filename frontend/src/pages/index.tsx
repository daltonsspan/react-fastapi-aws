import { Helmet } from 'react-helmet-async';
import { SplashScreen } from '@/components/loading-screen';

// ----------------------------------------------------------------------

export default function IndexPage() {
  return (
    <>
      <Helmet>
        <title>AI Legal Document Analysis</title>
      </Helmet>

      <SplashScreen />
    </>
  );
}
