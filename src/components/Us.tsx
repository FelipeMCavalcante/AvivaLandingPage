const FOTOS = [
  { src: '/img/momentos/adoracao.webp', alt: 'Adoração ao Santíssimo', legenda: 'Adoração', area: 'row-span-2' },
  { src: '/img/momentos/pregacao.webp', alt: 'Pregação para os jovens na paróquia', legenda: 'Formação', area: 'lg:col-span-2' },
  { src: '/img/momentos/oracao.webp', alt: 'Oração diante do altar', legenda: 'Oração', area: 'lg:row-span-2' },
  { src: '/img/momentos/servos.webp', alt: 'Servos do Aviva comemorando', legenda: 'Comunidade', area: 'col-span-2' },
];

export default function Us() {
  return (
    <section id='Us' className='bg-papel py-20 text-tinta sm:py-28'>
      <div className='container-aviva'>
        <div className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
          <div>
            <p className='olho text-chama-funda'>O movimento</p>
            <h2 className='titulo mt-5'>
              Jovens que querem ser <span className='palavra text-aviva-escuro'>modelo</span> na fé.
            </h2>
            <p className='mt-8 max-w-[58ch] text-[1.06rem] leading-relaxed text-tinta-suave'>
              O Aviva é um movimento católico de evangelização que nasceu no coração da juventude da{' '}
              <strong className='font-semibold text-tinta'>
                Paróquia Nossa Senhora da Glória (Fortaleza-CE)
              </strong>
              . Nosso propósito é formar autênticos discípulos a partir de experiências profundas de
              oração, vivência comunitária e doutrina sólida. Atuamos com encontros quinzenais,
              retiros, vigílias e iniciativas criativas de evangelização, especialmente voltadas aos
              jovens de 15 a 30 anos.
            </p>
          </div>

          <figure className='self-end border-t-2 border-tinta pt-8'>
            <blockquote className='font-serif text-[1.7rem] italic leading-[1.18] sm:text-4xl'>
              “Ninguém te despreze por seres jovem. Ao contrário, torna-te modelo para os fiéis na
              palavra, na conduta, no amor, na fé, na pureza.”
            </blockquote>
            <figcaption className='mt-5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-chama-funda'>
              1 Timóteo 4,12
            </figcaption>
          </figure>
        </div>

        <div className='mt-16 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] lg:mt-24 lg:grid-cols-4'>
          {FOTOS.map((f) => (
            <figure
              key={f.src}
              className={'group relative overflow-hidden rounded-2xl bg-noite-2 ' + f.area}
            >
              <img
                src={f.src}
                alt={f.alt}
                loading='lazy'
                className='h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-noite/75 via-transparent to-transparent' />
              <figcaption className='absolute bottom-3.5 left-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white'>
                {f.legenda}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
