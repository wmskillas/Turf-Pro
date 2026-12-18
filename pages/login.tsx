import React from "react";
import { OAuthButtonGroup } from "../components/OAuthButtonGroup";
import styles from "./login.module.css";

export default function LoginPage() {
  return <main className={styles.page}>
    <section className={styles.card}>
      <div className={styles.mark}><span/><span/><span/></div>
      <div className={styles.eyebrow}>INSTALLATION STUDIO</div>
      <h1>Welcome to <em>TurfPlan Pro.</em></h1>
      <p>Sign in to access your installation plans, saved projects, and material estimates.</p>
      <OAuthButtonGroup />
      <div className={styles.note}>Your projects are private to your account.</div>
    </section>
  </main>;
}