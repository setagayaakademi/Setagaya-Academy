import styles from "./WinterCourseBanner.module.css";

export function WinterCourseBanner() {
  return (
    <aside className={styles.banner} aria-label="冬期講習のお知らせ">
      <p className={styles.message}>冬期講習実施中</p>
      <a className={styles.link} href="#contact">
        お問い合わせはこちら
      </a>
    </aside>
  );
}
