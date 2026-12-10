// Premium button. Renders a link if you pass `href`, otherwise a <button>.
//
//   <Button href="#contact">Investor Inquiry</Button>              → solid gold
//   <Button href="#contact" variant="outline">…</Button>           → gold outline (dark sections)
//   <Button variant="outline-dark">…</Button>                      → dark outline (light sections)

const styles = {
  solid: "bg-gold text-onyx hover:bg-ivory",
  outline: "border border-gold/70 text-gold hover:bg-gold hover:text-onyx",
  "outline-dark": "border border-onyx/25 text-onyx hover:bg-onyx hover:text-ivory",
};

export default function Button({ href, children, variant = "solid", className = "", ...rest }) {
  const classes = `label inline-flex items-center justify-center gap-3 px-7 py-4 transition-colors duration-500 ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
