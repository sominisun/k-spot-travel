import styles from "./CompanionDock.module.css";

export function CompanionPet({ state = "idle" }: { state?: "idle" | "listening" | "thinking" }) {
  return (
    <span className={styles.pet} data-state={state} aria-hidden="true">
      <svg viewBox="0 0 72 72" role="img">
        <path className={styles.petShadow} d="M13 58c8 7 38 8 48 0-6 10-41 11-48 0Z" />
        <path className={styles.petTail} d="M55 42c11-2 11 10 4 13" />
        <path className={styles.petEar} d="M20 24 15 11l15 8M51 23l6-12-15 7" />
        <path className={styles.petBody} d="M16 35c0-13 8-21 20-21s21 8 21 21v14c0 10-8 16-21 16S16 59 16 49V35Z" />
        <path className={styles.petFace} d="M22 34c0-8 6-13 14-13s15 5 15 13v10c0 9-6 14-15 14s-14-5-14-14V34Z" />
        <path className={styles.petStripe} d="M31 23l2 6m8-6-2 6M24 30l5 2m19-2-5 2" />
        <circle className={styles.petEye} cx="30" cy="37" r="2" />
        <circle className={styles.petEye} cx="43" cy="37" r="2" />
        <path className={styles.petMouth} d="M33 44c2 2 5 2 7 0" />
        <path className={styles.petScarf} d="M20 49c9 4 23 4 32 0l-2 8c-10 4-19 4-28 0l-2-8Z" />
        <path className={styles.petTag} d="m35 52 4 2-3 5-4-4 3-3Z" />
      </svg>
      <i className={styles.petDotOne} />
      <i className={styles.petDotTwo} />
      <i className={styles.petDotThree} />
    </span>
  );
}
