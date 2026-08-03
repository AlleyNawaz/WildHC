import Link from "next/link";
import { Mountain, ArrowLeft } from "lucide-react";
import styles from "../Auth.module.css";

export default function Register() {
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
          <h1 className={styles.title}>Create an account</h1>
          <p className={styles.subtitle}>Join Wild to start planning your next adventure.</p>
        </div>
        
        <form className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="John Doe" className={styles.input} />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="hello@example.com" className={styles.input} />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" className={styles.input} />
          </div>
          
          <button type="button" className={`btn btn-primary ${styles.submitBtn}`}>
            Sign Up
          </button>
        </form>
        
        <div className={styles.footer}>
          Already have an account? <Link href="/auth/login" className={styles.link}>Log in</Link>
        </div>
      </div>
    </div>
  );
}
