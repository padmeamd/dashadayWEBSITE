import { EPISODES, MEMBERSHIP, SERIES_LINKS, getLatestPublicRelease } from "@/data/series";

/**
 * Четыре двери в самом верху страницы сериала.
 *
 * Пришедшему из соцсетей нужно знать за пару секунд: где новая глава,
 * откуда начинать, сколько стоит смотреть раньше всех и куда идти, если
 * уже заплатил. Всё это стояло ниже по странице, за вступлением и
 * анимациями.
 *
 * Эпизоды берутся из общих данных, так что новая глава подхватится и
 * здесь, и на главной одновременно.
 */
const SeriesActions = () => {
  const latest = getLatestPublicRelease();
  const first = EPISODES.find((e) => e.status === "streaming");
  const firstHref = first?.schedule.find((m) => m.watchHref)?.watchHref;
  /* Последняя часть лежит в Telegram, прямой ссылки на неё нет. Кнопка
     должна сказать это сама, иначе переход выглядит подменой. */
  const latestOnTelegram = latest?.watchHref === SERIES_LINKS.telegram;

  return (
    <nav className="tf-actions" aria-label="Ways to watch">
      {latest?.watchHref ? (
        <a
          href={latest.watchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="tf-action tf-action--primary"
        >
          {latestOnTelegram ? "Watch latest part on Telegram" : "Watch latest episode"}
        </a>
      ) : null}

      {firstHref ? (
        <a href={firstHref} target="_blank" rel="noopener noreferrer" className="tf-action">
          Start from Episode 1 on YouTube
        </a>
      ) : null}

      <a
        href={SERIES_LINKS.membershipJoin}
        target="_blank"
        rel="noopener noreferrer"
        className="tf-action tf-action--gold"
      >
        Become a member · {MEMBERSHIP.price} {MEMBERSHIP.priceInterval}
      </a>

      {/* Своя ссылка платящим: продавать им второй раз — плохая встреча.
          Приватный канал здесь не печатаем, он приходит с чеком. */}
      <a
        href="https://buymeacoffee.com/daydmedia"
        target="_blank"
        rel="noopener noreferrer"
        className="tf-action tf-action--quiet"
      >
        Already a member?
      </a>
    </nav>
  );
};

export default SeriesActions;
