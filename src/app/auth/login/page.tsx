import Link from "next/link";
import { Mountain, ArrowLeft } from "lucide-react";
import styles from "../Auth.module.css";

export default function Login() {
  return (
    <div className={styles.container}>
      <div className={styles.backLink}>
        <Link href="/" className="btn btn-outline" style={{ border: 'none' }}>
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
      
      <div className={styles.card}>
        <div className={styles.header}>
          <Mountain size={40} className={styles.logoIcon} />
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>Enter your details to access your account.</p>
        </div>
        
        <form className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="hello@example.com" className={styles.input} />
          </div>
          
          <div className={styles.formGroup}>
            <div className={styles.labelRow}>
              <label htmlFor="password">Password</label>
              <Link href="/auth/forgot-password" className={styles.forgot}>Forgot password?</Link>
            </div>
            <input type="password" id="password" placeholder="••••••••" className={styles.input} />
          </div>
          
          <button type="button" className={`btn btn-primary ${styles.submitBtn}`}>
            Sign In
          </button>
        </form>
        
        <div className={styles.footer}>
          Don't have an account? <Link href="/auth/register" className={styles.link}>Sign up</Link>
        </div>
      </div>
    </div>
  );
}
