import { useInView } from '../hooks/useInView';

// Wraps content in an element that fades up when scrolled into view.
// `as` picks the element type; children may be a function receiving `inView`.
export default function FadeIn({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`fade-in ${inView ? 'visible' : ''} ${className}`.trim()} {...rest}>
      {typeof children === 'function' ? children(inView) : children}
    </Tag>
  );
}
