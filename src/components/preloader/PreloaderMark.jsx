const NAME = 'Abdelaziz'

/**
 * Centered wordmark + caption for the preloader hero.
 */
export function PreloaderMark({ logoRef }) {
  const letters = NAME.split('')

  return (
    <div id="logo" ref={logoRef} className="preloader-mark">
      <div className="preloader-mark__inner">
        <p className="preloader-mark__eyebrow">Portfolio</p>
        <p className="preloader-mark__row" aria-label={NAME}>
          {letters.map((char, i) => (
            <span key={`${char}-${i}`} className="preloader-mark__cell">
              <span className="preloader-mark__char">{char}</span>
            </span>
          ))}
        </p>
        <div className="preloader-mark__line" aria-hidden="true" />
        <p className="preloader-mark__caption">Crafting digital experiences</p>
      </div>
    </div>
  )
}
