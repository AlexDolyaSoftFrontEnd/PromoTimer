import { useEffect, useState } from "react";
import styles from "./PromoTimer.module.css";

// Font Awesome imports
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";

/* -------------------------------------------------------
   commit: анимированный компонент за пределами рендера
   details:
   React не позволяет создавать компоненты внутри функции —
   это приводит к сбросу состояния. Поэтому AnimatedNumber 
   вынесен на верхний уровень файла.
-------------------------------------------------------- */
const AnimatedNumber = ({ value, prev }) => {
  const changed = value !== prev;

  return (
    <span
      className={`${styles.timer__num} ${
        changed ? styles["timer__num--animate"] : ""
      }`}
    >
      {String(value).padStart(2, "0")}
    </span>
  );
};

export default function PromoTimer() {
  /* -------------------------------------------------------
     commit: состояние таймера
     details:
     timeLeft — текущее время
     prevTime — нужно для определения изменений и запуска анимации
  -------------------------------------------------------- */
  const [timeLeft, setTimeLeft] = useState({});
  const [prevTime, setPrevTime] = useState({});

  /* -------------------------------------------------------
     commit: состояние пользователей онлайн
  -------------------------------------------------------- */
  const [onlineUsers] = useState(9330);

  /* -------------------------------------------------------
     commit: конечная дата отсчёта (+10 дней)
  -------------------------------------------------------- */
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 10);

  /* -------------------------------------------------------
     commit: интервал отсчёта
  -------------------------------------------------------- */
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) return;

      const newTime = {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };

      setPrevTime(timeLeft);  
      setTimeLeft(newTime);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /* -------------------------------------------------------
     commit: UI разметка таймера
  -------------------------------------------------------- */
  return (
    <div className={styles.timer}>
      
      {/* Блок дней */}
      <div className={styles["timer__block"]}>
        <AnimatedNumber value={timeLeft.days} prev={prevTime.days} />
        <div className={styles["timer__label"]}>
          днів до кінця події
        </div>
      </div>

      <div className={styles["timer__separator"]} />

      {/* Часы:минуты:секунды */}
      <div className={styles["timer__clock"]}>
        <AnimatedNumber value={timeLeft.hours} prev={prevTime.hours} />:
        <AnimatedNumber value={timeLeft.minutes} prev={prevTime.minutes} />:
        <AnimatedNumber value={timeLeft.seconds} prev={prevTime.seconds} />
      </div>

      {/* Пользователи онлайн */}
      <div className={styles["timer__users"]}>
        <div className={styles["timer__users-icon"]}>
          <FontAwesomeIcon icon={faEye} />
        </div>
        <div>
          <div className={styles["timer__users-count"]}>{onlineUsers} користувачів</div>
          <div className={styles["timer__users-label"]}>Зараз на сайті</div>
        </div>
      </div>

    </div>
  );
}
