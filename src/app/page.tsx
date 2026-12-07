import Comunidade from '@/components/Comunidade';
import Eventos from '@/components/Eventos';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Santos from '@/components/Santos';
import Serie from '@/components/Serie';
import Us from '@/components/Us';

export default function Home() {
  return (
    <main className='relative bg-noite'>
      <Header />
      <Hero />
      <Us />
      <Serie />
      <Eventos />
      <Santos />
      <Comunidade />
      <Footer />
    </main>
  );
}
