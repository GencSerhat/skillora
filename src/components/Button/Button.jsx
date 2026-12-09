import styles from './Button.module.css';

export default function Button({ href, children, variant = 'primary', className = '', ...props }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;
  if (href) return <a className={classes} href={href} {...props}>{children}</a>;
  return <button className={classes} type="button" {...props}>{children}</button>;
}
